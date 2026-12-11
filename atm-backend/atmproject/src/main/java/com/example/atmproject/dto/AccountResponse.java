package com.example.atmproject.dto;

import java.math.BigDecimal;

public class AccountResponse {
    private String accountNo;
    private String clientName;
    private String accountType;
    private BigDecimal balance;
    private BigDecimal minBalance;
    private String status;

    public AccountResponse() {}

    public AccountResponse(String accountNo, String clientName, String accountType,
                           BigDecimal balance, BigDecimal minBalance, String status) {
        this.accountNo = accountNo;
        this.clientName = clientName;
        this.accountType = accountType;
        this.balance = balance;
        this.minBalance = minBalance;
        this.status = status;
    }

    public String getAccountNo() { return accountNo; }
    public void setAccountNo(String accountNo) { this.accountNo = accountNo; }

    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }

    public String getAccountType() { return accountType; }
    public void setAccountType(String accountType) { this.accountType = accountType; }

    public BigDecimal getBalance() { return balance; }
    public void setBalance(BigDecimal balance) { this.balance = balance; }

    public BigDecimal getMinBalance() { return minBalance; }
    public void setMinBalance(BigDecimal minBalance) { this.minBalance = minBalance; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
