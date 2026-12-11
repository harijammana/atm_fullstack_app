# Full-Stack ATM Management System

A modern, ATM kiosk-style full-stack web application built with **React.js**, **Tailwind CSS**, **Spring Boot**, and **MySQL**.

## Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, Axios, React Router
- **Backend:** Java, Spring Boot, Spring Data JPA, Hibernate, REST APIs
- **Database:** MySQL (`bank_managment_system`)

## Key Features
- **Secure ATM Login:** Account number and 4-digit PIN authentication with protected routes and session persistence.
- **Interactive Dashboard:** Virtual debit card preview displaying live balance, account type, status, and minimum balance.
- **Cash Deposit & Withdrawal:** Quick-select amount buttons, minimum balance validation, processing spinners, and animated receipts.
- **Fund Transfer:** Real-time account-to-account transfers with self-transfer checks, active/deactive account validation, and success/failure animations.
- **Mini Statement:** Filterable transaction history (`ALL`, `DEPOSIT`, `WITHDRAW`, `TRANSFER`) with credit/debit color badges.
- **Change PIN:** Secure 4-digit PIN update with current PIN verification.

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/atm/login` | Authenticate account number & PIN |
| `GET` | `/api/atm/account/{accountNo}` | Fetch live account details & balance |
| `POST` | `/api/atm/deposit` | Deposit cash into account |
| `POST` | `/api/atm/withdraw` | Withdraw cash with min-balance check |
| `POST` | `/api/atm/transfer` | Transfer funds between active accounts |
| `GET` | `/api/atm/transactions/{accountNo}` | Get transaction history |
| `PUT` | `/api/atm/change-pin` | Update 4-digit ATM PIN |

## Local Setup

### 1. Database
Import `database.sql` into MySQL Workbench to create the `bank_managment_system` schema and sample tables.

### 2. Backend (`atm-backend`)
Update MySQL credentials in `atm-backend/src/main/resources/application.properties` and run the Spring Boot application on port `8080`.

### 3. Frontend (`atm-frontend`)
```bash
cd atm-frontend
npm install
npm run dev