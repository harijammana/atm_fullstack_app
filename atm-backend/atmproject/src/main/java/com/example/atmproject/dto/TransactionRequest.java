package com.example.atmproject.dto;

import java.math.BigDecimal;

public class TransactionRequest {
    private String accountNo;
    private BigDecimal amount;

    public TransactionRequest() {}

    public String getAccountNo() { return accountNo; }
    public void setAccountNo(String accountNo) { this.accountNo = accountNo; }

    public BigDecimal getAmount() { return amount; }
    public void setAmount(BigDecimal amount) { this.amount = amount; }
}
