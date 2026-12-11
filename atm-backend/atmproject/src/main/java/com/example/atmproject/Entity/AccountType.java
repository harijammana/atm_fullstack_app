package com.example.atmproject.Entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "account_types")
public class AccountType {

    @Id
    @Column(name = "type_id")
    private Integer typeId;

    @Column(name = "type_name", nullable = false, length = 50)
    private String typeName;

    @Column(name = "min_balance", precision = 15, scale = 2)
    private BigDecimal minBalance;

    @Column(name = "interest_rate", length = 20)
    private String interestRate;

    public AccountType() {}

    public Integer getTypeId() {
        return typeId;
    }

    public void setTypeId(Integer typeId) {
        this.typeId = typeId;
    }

    public String getTypeName() {
        return typeName;
    }

    public void setTypeName(String typeName) {
        this.typeName = typeName;
    }

    public BigDecimal getMinBalance() {
        return minBalance;
    }

    public void setMinBalance(BigDecimal minBalance) {
        this.minBalance = minBalance;
    }

    public String getInterestRate() {
        return interestRate;
    }

    public void setInterestRate(String interestRate) {
        this.interestRate = interestRate;
    }
}
