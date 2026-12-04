package com.zubrilovskaya.deal.mapper;

import com.zubrilovskaya.deal.dto.CreditDto;
import com.zubrilovskaya.deal.dto.LoanOfferDto;
import com.zubrilovskaya.deal.dto.LoanStatementRequestDto;
import com.zubrilovskaya.deal.dto.ScoringDataDto;
import com.zubrilovskaya.deal.entity.Client;
import com.zubrilovskaya.deal.entity.Credit;
import com.zubrilovskaya.deal.entity.Passport;
import org.springframework.stereotype.Component;

@Component
public class DealMapper {

    public Client toClient(LoanStatementRequestDto request) {
        Client client = new Client();
        client.setLastName(request.getLastName());
        client.setFirstName(request.getFirstName());
        client.setMiddleName(request.getMiddleName());
        client.setBirthDate(request.getBirthdate());
        client.setEmail(request.getEmail());
        client.setPassport(new Passport(request.getPassportSeries(), request.getPassportNumber()));
        return client;
    }

    public ScoringDataDto toScoringData(Client client, LoanOfferDto offer) {
        return ScoringDataDto.builder()
                .amount(offer.getRequestedAmount())
                .term(offer.getTerm())
                .firstName(client.getFirstName())
                .lastName(client.getLastName())
                .middleName(client.getMiddleName())
                .birthdate(client.getBirthDate())
                .passportSeries(client.getPassport().getSeries())
                .passportNumber(client.getPassport().getNumber())
                .isInsuranceEnabled(offer.getIsInsuranceEnabled())
                .isSalaryClient(offer.getIsSalaryClient())
                .build();
    }

    public Credit toCredit(CreditDto dto) {
        Credit credit = new Credit();
        credit.setAmount(dto.getAmount());
        credit.setTerm(dto.getTerm());
        credit.setMonthlyPayment(dto.getMonthlyPayment());
        credit.setRate(dto.getRate());
        credit.setPsk(dto.getPsk());
        credit.setPaymentSchedule(dto.getPaymentSchedule());
        credit.setInsuranceEnabled(dto.getIsInsuranceEnabled());
        credit.setSalaryClient(dto.getIsSalaryClient());
        return credit;
    }
}