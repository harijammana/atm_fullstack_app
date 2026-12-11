package com.example.atmproject.dto;

public class PinChangeRequest {
    private String accountNo;
    private Integer oldPin;
    private Integer newPin;

    public PinChangeRequest() {}

    public String getAccountNo() { return accountNo; }
    public void setAccountNo(String accountNo) { this.accountNo = accountNo; }

    public Integer getOldPin() { return oldPin; }
    public void setOldPin(Integer oldPin) { this.oldPin = oldPin; }

    public Integer getNewPin() { return newPin; }
    public void setNewPin(Integer newPin) { this.newPin = newPin; }
}
