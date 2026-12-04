package com.zubrilovskaya.deal.service;

import com.zubrilovskaya.deal.client.CalculatorClient;
import com.zubrilovskaya.deal.dto.CreditDto;
import com.zubrilovskaya.deal.dto.LoanOfferDto;
import com.zubrilovskaya.deal.dto.LoanStatementRequestDto;
import com.zubrilovskaya.deal.entity.ApplicationStatus;
import com.zubrilovskaya.deal.entity.ChangeType;
import com.zubrilovskaya.deal.entity.Client;
import com.zubrilovskaya.deal.entity.Credit;
import com.zubrilovskaya.deal.entity.Statement;
import com.zubrilovskaya.deal.exception.CalculatorResponseException;
import com.zubrilovskaya.deal.exception.NotFoundException;
import com.zubrilovskaya.deal.mapper.DealMapper;
import com.zubrilovskaya.deal.repository.ClientRepository;
import com.zubrilovskaya.deal.repository.CreditRepository;
import com.zubrilovskaya.deal.repository.StatementRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.UUID;

/**
 * Сервис для обработки бизнес-логики кредитных заявок.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class DealService {
    private final ClientRepository clientRepository;
    private final StatementRepository statementRepository;
    private final CreditRepository creditRepository;
    private final CalculatorClient calculatorClient;
    private final DealMapper dealMapper;

    /**
     * Создает кредитную заявку.
     * <p>
     * Метод создает и сохраняет клиента в БД, создает заявку со статусом PREAPPROVAL.
     * После этого отправляет запрос в микросервис Calculator для получения списка кредитных предложений
     * и присваивает каждому предложению ID созданной заявки.
     *
     * @param request DTO с данными клиента и параметрами кредита
     * @return Список из 4 кредитных предложений
     */
    @Transactional
    public List<LoanOfferDto> createStatement(LoanStatementRequestDto request) {
        Client client = clientRepository.save(dealMapper.toClient(request));
        log.info("Клиент сохранён: clientId={}", client.getClientId());

        Statement statement = new Statement();
        statement.setClient(client);
        statement.setCreationDate(LocalDateTime.now());
        statement.changeStatus(ApplicationStatus.PREAPPROVAL, ChangeType.AUTOMATIC);
        UUID statementId = statementRepository.save(statement).getStatementId();
        log.info("Заявка сохранена: statementId={}, статус={}", statementId, ApplicationStatus.PREAPPROVAL);

        List<LoanOfferDto> receivedOffers = calculatorClient.getOffers(request);
        if (receivedOffers == null || receivedOffers.size() != 4
                || receivedOffers.stream().anyMatch(offer -> offer == null || offer.getRate() == null)) {
            log.error("Калькулятор вернул некорректный набор предложений: {}",
                    receivedOffers == null ? "null" : receivedOffers.size());
            throw new CalculatorResponseException("Калькулятор не вернул 4 предложения");
        }
        List<LoanOfferDto> offers = receivedOffers.stream()
                .map(offer -> {
                    offer.setStatementId(statementId);
                    return offer;
                })
                .sorted(Comparator.comparing(LoanOfferDto::getRate).reversed())
                .toList();
        log.info("Заявка statementId={}: сформировано предложений: {}", statementId, offers.size());
        return offers;
    }

    /**
     * Выбирает одно кредитное предложение и запускает полный расчет кредита.
     * <p>
     * Метод находит заявку по ID, обновляет её статус на APPROVED, сохраняет выбранное предложение.
     * Затем формирует данные для скоринга, отправляет их в Calculator, получает полный расчет кредита,
     * сохраняет кредит в БД и обновляет статус заявки на CC_APPROVED.
     *
     * @param request DTO с выбранным кредитным предложением
     * @throws NotFoundException если заявка с указанным ID не найдена в базе данных
     */
    @Transactional
    public void selectOffer(LoanOfferDto request) {
        UUID statementId = request.getStatementId();
        log.info("Выбор предложения: statementId={}, сумма={}, срок={}",
                statementId, request.getRequestedAmount(), request.getTerm());

        Statement statement = statementRepository.findById(statementId)
                .orElseThrow(() -> new NotFoundException("Заявка не найдена"));

        statement.changeStatus(ApplicationStatus.APPROVED, ChangeType.MANUAL);
        statement.setAppliedOffer(request);
        statement = statementRepository.save(statement);
        log.info("Заявка statementId={}: предложение принято, статус={}", statementId, ApplicationStatus.APPROVED);

        CreditDto creditDto = calculatorClient.calculate(dealMapper.toScoringData(statement.getClient(), request));
        if (creditDto == null) {
            log.error("Калькулятор не вернул расчет кредита");
            throw new CalculatorResponseException("Калькулятор не вернул расчет кредита");
        }

        Credit credit = creditRepository.save(dealMapper.toCredit(creditDto));
        log.info("Кредит сохранён: creditId={}", credit.getCreditId());

        statement.setCredit(credit);
        statement.changeStatus(ApplicationStatus.CC_APPROVED, ChangeType.AUTOMATIC);
        statementRepository.save(statement);
        log.info("Заявка statementId={}: расчёт завершён, статус={}", statementId, ApplicationStatus.CC_APPROVED);
    }
}
