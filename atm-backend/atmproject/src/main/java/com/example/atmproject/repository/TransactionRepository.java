package com.example.atmproject.repository;


import com.example.atmproject.Entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Integer> {
    List<Transaction> findByAccount_AccountNoOrderByTransactionDateDesc(String accountNo);
}