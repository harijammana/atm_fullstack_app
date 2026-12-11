package com.example.atmproject.service;

import com.example.atmproject.dto.*;
import com.example.atmproject.Entity.Account;
import com.example.atmproject.Entity.AuditLog;
import com.example.atmproject.Entity.Transaction;
import com.example.atmproject.repository.AccountRepository;
import com.example.atmproject.repository.AuditLogRepository;
import com.example.atmproject.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ATMservice {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;
    private final AuditLogRepository auditLogRepository;

    public ATMservice(AccountRepository accountRepository,
                      TransactionRepository transactionRepository,
                      AuditLogRepository auditLogRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
        this.auditLogRepository = auditLogRepository;
    }

    public AccountResponse login(LoginRequest request) {
        if (request.getAccountNo() == null || request.getPin() == null) {
            throw new RuntimeException("Account number and PIN are required");
        }

        Account account = accountRepository
                .findByAccountNoAndPin(request.getAccountNo(), request.getPin())
                .orElseThrow(() -> new RuntimeException("Invalid account number or PIN"));

        if ("BLOCKED".equalsIgnoreCase(account.getStatus()) ||
                "INACTIVE".equalsIgnoreCase(account.getStatus())) {
            throw new RuntimeException("Account is " + account.getStatus());
        }

        auditLogRepository.save(new AuditLog("ATM Login successful for account: " + account.getAccountNo()));
        return mapToAccountResponse(account);
    }

    public AccountResponse getAccountDetails(String accountNo) {
        Account account = findAccountOrThrow(accountNo);
        return mapToAccountResponse(account);
    }

    @Transactional
    public AccountResponse deposit(TransactionRequest request) {
        validateAmount(request.getAmount());
        Account account = findAccountOrThrow(request.getAccountNo());
        validateAccountActive(account, "your");

        BigDecimal currentBalance = safeAmount(account.getBalance());
        BigDecimal newBalance = currentBalance.add(request.getAmount());
        account.setBalance(newBalance);
        accountRepository.save(account);

        saveTransaction(account, "DEPOSIT", request.getAmount());
        auditLogRepository.save(new AuditLog("Deposited ₹" + request.getAmount() + " to " + account.getAccountNo()));

        return mapToAccountResponse(account);
    }

    @Transactional
    public AccountResponse withdraw(TransactionRequest request) {
        validateAmount(request.getAmount());
        Account account = findAccountOrThrow(request.getAccountNo());

        BigDecimal currentBalance = safeAmount(account.getBalance());
        BigDecimal minBalance = getMinBalance(account);
        BigDecimal newBalance = currentBalance.subtract(request.getAmount());

        if (newBalance.compareTo(minBalance) < 0) {
            throw new RuntimeException("Insufficient balance. Minimum balance required: ₹" + minBalance);
        }

        account.setBalance(newBalance);
        accountRepository.save(account);

        saveTransaction(account, "WITHDRAW", request.getAmount());
        auditLogRepository.save(new AuditLog("Withdrew ₹" + request.getAmount() + " from " + account.getAccountNo()));

        return mapToAccountResponse(account);
    }

    @Transactional
    public AccountResponse transfer(TransferRequest request) {
        validateAmount(request.getAmount());

        if (request.getFromAccountNo().equals(request.getToAccountNo())) {
            throw new RuntimeException("Cannot transfer to the same account");
        }

        Account sender = findAccountOrThrow(request.getFromAccountNo());
        Account receiver = findAccountOrThrow(request.getToAccountNo());
        validateAccountActive(sender, "your");
        validateAccountActive(receiver,"Receiver");

        BigDecimal senderBalance = safeAmount(sender.getBalance());
        BigDecimal senderMinBalance = getMinBalance(sender);
        BigDecimal senderNewBalance = senderBalance.subtract(request.getAmount());

        if (senderNewBalance.compareTo(senderMinBalance) < 0) {
            throw new RuntimeException("Insufficient balance for transfer. Minimum balance required: ₹" + senderMinBalance);
        }

        sender.setBalance(senderNewBalance);
        receiver.setBalance(safeAmount(receiver.getBalance()).add(request.getAmount()));

        accountRepository.save(sender);
        accountRepository.save(receiver);

        saveTransaction(sender, "TRANSFER_OUT", request.getAmount());
        saveTransaction(receiver, "TRANSFER_IN", request.getAmount());
        auditLogRepository.save(new AuditLog("Transferred ₹" + request.getAmount()
                + " from " + sender.getAccountNo() + " to " + receiver.getAccountNo()));

        return mapToAccountResponse(sender);
    }

    @Transactional
    public String changePin(PinChangeRequest request) {
        Account account = findAccountOrThrow(request.getAccountNo());

        if (request.getOldPin() == null || !request.getOldPin().equals(account.getPin())) {
            throw new RuntimeException("Current PIN is incorrect");
        }

        if (request.getNewPin() == null || request.getNewPin() < 1000 || request.getNewPin() > 9999) {
            throw new RuntimeException("New PIN must be a 4-digit number");
        }

        account.setPin(request.getNewPin());
        accountRepository.save(account);
        auditLogRepository.save(new AuditLog("PIN changed for account: " + account.getAccountNo()));

        return "PIN updated successfully";
    }

    public List<TransactionResponse> getTransactionHistory(String accountNo) {
        findAccountOrThrow(accountNo);
        return transactionRepository.findByAccount_AccountNoOrderByTransactionDateDesc(accountNo)
                .stream()
                .map(tx -> new TransactionResponse(
                        tx.getTransactionId(),
                        tx.getAccount().getAccountNo(),
                        tx.getTransactionType(),
                        tx.getAmount(),
                        tx.getTransactionDate()
                ))
                .collect(Collectors.toList());
    }

    // Helper methods
    private Account findAccountOrThrow(String accountNo) {
        return accountRepository.findByAccountNo(accountNo)
                .orElseThrow(() -> new RuntimeException("Account not found: " + accountNo));
    }

    private void validateAmount(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Amount must be greater than zero");
        }
    }

    private BigDecimal safeAmount(BigDecimal value) {
        return value != null ? value : BigDecimal.ZERO;
    }

    private BigDecimal getMinBalance(Account account) {
        if (account.getAccountType() != null && account.getAccountType().getMinBalance() != null) {
            return account.getAccountType().getMinBalance();
        }
        return BigDecimal.ZERO;
    }

    private void saveTransaction(Account account, String type, BigDecimal amount) {
        Transaction tx = new Transaction();
        tx.setAccount(account);
        tx.setTransactionType(type);
        tx.setAmount(amount);
        transactionRepository.save(tx);
    }
    private void validateAccountActive(Account account, String label) {
        String status = account.getStatus();
        if (status != null && !status.trim().equalsIgnoreCase("ACTIVE")) {
            throw new RuntimeException(label + " account is " + status + ". Transaction not allowed.");
        }
    }

    private AccountResponse mapToAccountResponse(Account account) {
        String clientName = account.getClient() != null ? account.getClient().getClientName() : "Customer";
        String typeName = account.getAccountType() != null ? account.getAccountType().getTypeName() : "Standard";
        return new AccountResponse(
                account.getAccountNo(),
                clientName,
                typeName,
                safeAmount(account.getBalance()),
                getMinBalance(account),
                account.getStatus()
        );
    }
}
