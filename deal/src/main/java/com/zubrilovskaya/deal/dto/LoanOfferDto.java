package com.zubrilovskaya.deal.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LoanOfferDto {
    @NotNull
    @JsonProperty("statementId")
    private UUID statementId;

    @NotNull
    @Positive
    @JsonProperty("requestedAmount")
    private BigDecimal requestedAmount;

    @NotNull
    @Positive
    @JsonProperty("totalAmount")
    private BigDecimal totalAmount;

    @NotNull
    @Min(6)
    @Max(360)
    @JsonProperty("term")
    private Integer term;

    @NotNull
    @Positive
    @JsonProperty("monthlyPayment")
    private BigDecimal monthlyPayment;

    @NotNull
    @Positive
    @JsonProperty("rate")
    private BigDecimal rate;

    @NotNull
    @JsonProperty("isInsuranceEnabled")
    private Boolean isInsuranceEnabled;

    @NotNull
    @JsonProperty("isSalaryClient")
    private Boolean isSalaryClient;
}
