package com.example.atmproject.controller;

import com.example.atmproject.dto.*;
import com.example.atmproject.service.ATMservice;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.dao.DataAccessException;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/atm")
public class AtmController {

    private final ATMservice atmService;

    public AtmController(ATMservice atmService) {
        this.atmService = atmService;
    }

    @PostMapping("/login")
    public ResponseEntity<AccountResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(atmService.login(request));
    }

    @GetMapping("/account/{accountNo}")
    public ResponseEntity<AccountResponse> getAccount(@PathVariable String accountNo) {
        return ResponseEntity.ok(atmService.getAccountDetails(accountNo));
    }

    @PostMapping("/deposit")
    public ResponseEntity<AccountResponse> deposit(@RequestBody TransactionRequest request) {
        return ResponseEntity.ok(atmService.deposit(request));
    }

    @PostMapping("/withdraw")
    public ResponseEntity<AccountResponse> withdraw(@RequestBody TransactionRequest request) {
        return ResponseEntity.ok(atmService.withdraw(request));
    }

    @PostMapping("/transfer")
    public ResponseEntity<AccountResponse> transfer(@RequestBody TransferRequest request) {
        return ResponseEntity.ok(atmService.transfer(request));
    }

    @PutMapping("/change-pin")
    public ResponseEntity<?> changePin(@RequestBody PinChangeRequest request) {
        String message = atmService.changePin(request);
        return ResponseEntity.ok(Map.of("message", message));
    }

    @GetMapping("/transactions/{accountNo}")
    public ResponseEntity<List<TransactionResponse>> getTransactions(@PathVariable String accountNo) {
        return ResponseEntity.ok(atmService.getTransactionHistory(accountNo));
    }

    @ExceptionHandler(DataAccessException.class)
    public ResponseEntity<?> handleDatabaseErrors(DataAccessException ex) {
        String cleanMessage = ex.getMostSpecificCause().getMessage();
        return ResponseEntity.badRequest().body(Map.of("error", cleanMessage));
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<?> handleErrors(RuntimeException ex) {
        return ResponseEntity.badRequest().body(Map.of("error", ex.getMessage()));
    }
}