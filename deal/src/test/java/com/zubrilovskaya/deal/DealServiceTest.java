package com.zubrilovskaya.deal;

import com.zubrilovskaya.deal.client.CalculatorClient;
import com.zubrilovskaya.deal.dto.CreditDto;
import com.zubrilovskaya.deal.dto.LoanOfferDto;
import com.zubrilovskaya.deal.dto.LoanStatementRequestDto;
import com.zubrilovskaya.deal.entity.ApplicationStatus;
import com.zubrilovskaya.deal.entity.Client;
import com.zubrilovskaya.deal.entity.Credit;
import com.zubrilovskaya.deal.entity.Passport;
import com.zubrilovskaya.deal.entity.Statement;
import com.zubrilovskaya.deal.exception.CalculatorResponseException;
import com.zubrilovskaya.deal.mapper.DealMapper;
import com.zubrilovskaya.deal.repository.ClientRepository;
import com.zubrilovskaya.deal.repository.CreditRepository;
import com.zubrilovskaya.deal.repository.StatementRepository;
import com.zubrilovskaya.deal.service.DealService;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.atLeastOnce;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DealServiceTest {

    @Mock
    private ClientRepository clientRepository;
    @Mock
    private StatementRepository statementRepository;
    @Mock
    private CreditRepository creditRepository;
    @Mock
    private CalculatorClient calculatorClient;

    @Spy
    private DealMapper dealMapper = new DealMapper();

    @InjectMocks
    private DealService dealService;

    @Test
    void createStatement_shouldSaveClientAndStatementAndReturnOffers() {
        LoanStatementRequestDto request = new LoanStatementRequestDto();
        request.setAmount(new BigDecimal("300000"));
        request.setTerm(12);
        request.setFirstName("Иван");
        request.setLastName("Иванов");

        List<LoanOfferDto> calculatorOffers = List.of(
                offerWithRate("16.0"),
                offerWithRate("20.0"),
                offerWithRate("18.0"),
                offerWithRate("17.0"));
        UUID statementId = UUID.randomUUID();

        when(clientRepository.save(any(Client.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(statementRepository.save(any(Statement.class))).thenAnswer(invocation -> {
            Statement statement = invocation.getArgument(0);
            statement.setStatementId(statementId);
            return statement;
        });
        when(calculatorClient.getOffers(any())).thenReturn(calculatorOffers);

        List<LoanOfferDto> result = dealService.createStatement(request);

        assertThat(result).extracting(LoanOfferDto::getRate).containsExactly(
                new BigDecimal("20.0"),
                new BigDecimal("18.0"),
                new BigDecimal("17.0"),
                new BigDecimal("16.0"));
        assertThat(result.get(0).getStatementId()).isEqualTo(statementId);
        verify(clientRepository).save(any(Client.class));
        verify(statementRepository).save(any(Statement.class));
        verify(calculatorClient).getOffers(any());
    }

    @Test
    void createStatement_shouldThrowWhenCalculatorReturnsWrongNumberOfOffers() {
        UUID statementId = UUID.randomUUID();
        when(clientRepository.save(any(Client.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(statementRepository.save(any(Statement.class))).thenAnswer(invocation -> {
            Statement statement = invocation.getArgument(0);
            statement.setStatementId(statementId);
            return statement;
        });
        when(calculatorClient.getOffers(any())).thenReturn(List.of());

        assertThatThrownBy(() -> dealService.createStatement(new LoanStatementRequestDto()))
                .isInstanceOf(CalculatorResponseException.class)
                .hasMessage("Калькулятор не вернул 4 предложения");
    }

    @Test
    void selectOffer_shouldUpdateStatusAndCreateCredit() {
        UUID statementId = UUID.randomUUID();
        LoanOfferDto offer = new LoanOfferDto();
        offer.setStatementId(statementId);
        offer.setRequestedAmount(new BigDecimal("300000"));
        offer.setTerm(12);
        offer.setIsInsuranceEnabled(true);
        offer.setIsSalaryClient(false);

        Statement statement = new Statement();
        statement.setStatementId(statementId);
        statement.setStatus(ApplicationStatus.PREAPPROVAL);
        Client client = new Client();
        client.setFirstName("Иван");
        client.setLastName("Иванов");
        client.setMiddleName("Петрович");
        client.setBirthDate(LocalDate.of(2000, 1, 1));
        client.setPassport(new Passport("1234", "567890"));
        statement.setClient(client);

        CreditDto creditDto = new CreditDto();
        creditDto.setAmount(new BigDecimal("300000"));
        creditDto.setPsk(new BigDecimal("16.1"));
        creditDto.setPaymentSchedule(List.of());

        when(statementRepository.findById(statementId)).thenReturn(Optional.of(statement));
        when(calculatorClient.calculate(any())).thenReturn(creditDto);
        when(creditRepository.save(any(Credit.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(statementRepository.save(any(Statement.class))).thenAnswer(invocation -> invocation.getArgument(0));

        dealService.selectOffer(offer);

        assertThat(statement.getStatus()).isEqualTo(ApplicationStatus.CC_APPROVED);
        verify(creditRepository).save(any(Credit.class));
        verify(statementRepository, atLeastOnce()).save(statement);
    }

    @Test
    void selectOffer_shouldThrowWhenCalculatorReturnsNullCredit() {
        UUID statementId = UUID.randomUUID();
        LoanOfferDto offer = offerWithRate("16.0");
        offer.setStatementId(statementId);
        offer.setRequestedAmount(new BigDecimal("300000"));
        offer.setTerm(12);
        offer.setIsInsuranceEnabled(true);
        offer.setIsSalaryClient(false);

        Client client = new Client();
        client.setPassport(new Passport("1234", "567890"));
        Statement statement = new Statement();
        statement.setStatementId(statementId);
        statement.setClient(client);

        when(statementRepository.findById(statementId)).thenReturn(Optional.of(statement));
        when(statementRepository.save(any(Statement.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(calculatorClient.calculate(any())).thenReturn(null);

        assertThatThrownBy(() -> dealService.selectOffer(offer))
                .isInstanceOf(CalculatorResponseException.class)
                .hasMessage("Калькулятор не вернул расчет кредита");
        verify(creditRepository, never()).save(any(Credit.class));
    }

    private LoanOfferDto offerWithRate(String rate) {
        LoanOfferDto offer = new LoanOfferDto();
        offer.setRate(new BigDecimal(rate));
        return offer;
    }
}