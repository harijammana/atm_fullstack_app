package com.example.atmproject.dto;


public class LoginRequest {
    private String accountNo;
    private Integer pin;

    public LoginRequest() {}

    public String getAccountNo() { return accountNo; }
    public void setAccountNo(String accountNo) { this.accountNo = accountNo; }

    public Integer getPin() { return pin; }
    public void setPin(Integer pin) { this.pin = pin; }
}
