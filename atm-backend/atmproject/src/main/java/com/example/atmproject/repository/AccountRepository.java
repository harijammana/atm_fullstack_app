package com.example.atmproject.repository;


import com.example.atmproject.Entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AccountRepository extends JpaRepository<Account, Integer> {
    Optional<Account> findByAccountNo(String accountNo);
    Optional<Account> findByAccountNoAndPin(String accountNo, Integer pin);
}