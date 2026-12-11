-- MySQL dump 10.13  Distrib 8.0.31, for Win64 (x86_64)
--
-- Host: localhost    Database: bank_managment_system
-- ------------------------------------------------------
-- Server version	8.0.31

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `account_types`
--

DROP TABLE IF EXISTS `account_types`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `account_types` (
  `type_id` int NOT NULL,
  `type_name` varchar(50) NOT NULL,
  `min_balance` decimal(15,2) DEFAULT '0.00',
  `interest_rate` varchar(20) DEFAULT NULL,
  PRIMARY KEY (`type_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `account_types`
--

LOCK TABLES `account_types` WRITE;
/*!40000 ALTER TABLE `account_types` DISABLE KEYS */;
INSERT INTO `account_types` VALUES (101,'Savings',0.00,'0-7%'),(102,'Current',2000.00,'7%'),(103,'Salary',500.00,'2-7%');
/*!40000 ALTER TABLE `account_types` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `accounts`
--

DROP TABLE IF EXISTS `accounts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `accounts` (
  `account_id` int NOT NULL AUTO_INCREMENT,
  `client_id` int DEFAULT NULL,
  `type_id` int DEFAULT NULL,
  `account_no` varchar(20) NOT NULL,
  `balance` decimal(15,2) DEFAULT NULL,
  `statuss` varchar(20) DEFAULT NULL,
  `created_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `pin` int DEFAULT '1234',
  PRIMARY KEY (`account_id`),
  UNIQUE KEY `account_no` (`account_no`),
  KEY `client_id` (`client_id`),
  KEY `type_id` (`type_id`),
  CONSTRAINT `accounts_ibfk_1` FOREIGN KEY (`client_id`) REFERENCES `clients` (`client_id`),
  CONSTRAINT `accounts_ibfk_2` FOREIGN KEY (`type_id`) REFERENCES `account_types` (`type_id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `accounts`
--

LOCK TABLES `accounts` WRITE;
/*!40000 ALTER TABLE `accounts` DISABLE KEYS */;
INSERT INTO `accounts` VALUES (1,2001,103,'324176984',0.00,'Deactive','2026-07-03 13:47:54',1234),(2,2001,101,'415287103',20300.00,'Active','2026-07-03 13:47:54',1234),(3,2001,102,'526398214',23500.00,'Active','2026-07-03 13:47:54',1234),(4,2002,101,'637409325',14000.00,'Active','2026-07-03 13:47:54',1234),(5,2002,102,'748510436',45000.00,'Active','2026-07-03 13:47:54',1234),(6,2003,101,'859621547',18000.00,'Active','2026-07-03 13:47:54',1234),(7,2003,103,'960732658',40500.00,'Active','2026-07-03 13:47:54',1234),(8,2004,101,'171843769',45000.00,'Active','2026-07-03 13:47:54',1234),(9,2005,101,'282954880',13000.00,'Active','2026-07-03 13:47:54',1234),(10,2005,102,'393065991',23500.00,'Active','2026-07-03 13:47:54',1234),(11,2006,101,'504176002',0.00,'Deactive','2026-07-03 13:47:54',1234),(12,2006,102,'615287113',70000.00,'Active','2026-07-03 13:47:54',1234),(13,2006,103,'726398224',65000.00,'Active','2026-07-03 13:47:54',1234),(14,2007,101,'837509335',6500.00,'Active','2026-07-03 13:47:54',1234),(15,2007,102,'948620446',16500.00,'Active','2026-07-03 13:47:54',1234),(16,2008,101,'901405136',6000.00,'Active','2026-12-11 13:49:43',1234);
/*!40000 ALTER TABLE `accounts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `audit_log`
--

DROP TABLE IF EXISTS `audit_log`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `audit_log` (
  `log_id` int NOT NULL AUTO_INCREMENT,
  `message` text,
  `time_stamp` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`log_id`)
) ENGINE=InnoDB AUTO_INCREMENT=48 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `audit_log`
--

LOCK TABLES `audit_log` WRITE;
/*!40000 ALTER TABLE `audit_log` DISABLE KEYS */;
INSERT INTO `audit_log` VALUES (1,'ACCOUNT REGISTRY - New Account No: 324176984 opened for Client ID: 2001','2026-07-03 13:47:54'),(2,'ACCOUNT REGISTRY - New Account No: 415287103 opened for Client ID: 2001','2026-07-03 13:47:54'),(3,'ACCOUNT REGISTRY - New Account No: 526398214 opened for Client ID: 2001','2026-07-03 13:47:54'),(4,'ACCOUNT REGISTRY - New Account No: 637409325 opened for Client ID: 2002','2026-07-03 13:47:54'),(5,'ACCOUNT REGISTRY - New Account No: 748510436 opened for Client ID: 2002','2026-07-03 13:47:54'),(6,'ACCOUNT REGISTRY - New Account No: 859621547 opened for Client ID: 2003','2026-07-03 13:47:54'),(7,'ACCOUNT REGISTRY - New Account No: 960732658 opened for Client ID: 2003','2026-07-03 13:47:54'),(8,'ACCOUNT REGISTRY - New Account No: 171843769 opened for Client ID: 2004','2026-07-03 13:47:54'),(9,'ACCOUNT REGISTRY - New Account No: 282954880 opened for Client ID: 2005','2026-07-03 13:47:54'),(10,'ACCOUNT REGISTRY - New Account No: 393065991 opened for Client ID: 2005','2026-07-03 13:47:54'),(11,'ACCOUNT REGISTRY - New Account No: 504176002 opened for Client ID: 2006','2026-07-03 13:47:54'),(12,'ACCOUNT REGISTRY - New Account No: 615287113 opened for Client ID: 2006','2026-07-03 13:47:54'),(13,'ACCOUNT REGISTRY - New Account No: 726398224 opened for Client ID: 2006','2026-07-03 13:47:54'),(14,'ACCOUNT REGISTRY - New Account No: 837509335 opened for Client ID: 2007','2026-07-03 13:47:54'),(15,'ACCOUNT REGISTRY - New Account No: 948620446 opened for Client ID: 2007','2026-07-03 13:47:54'),(16,'ATM Login successful for account: 415287103','2026-12-11 09:02:45'),(17,'Deposited ₹100 to 415287103','2026-12-11 09:05:56'),(18,'ATM Login successful for account: 415287103','2026-12-11 12:04:22'),(19,'ATM Login successful for account: 415287103','2026-12-11 12:12:04'),(20,'Deposited ₹300 to 415287103','2026-12-11 12:12:39'),(21,'Deposited ₹500 to 415287103','2026-12-11 12:12:51'),(22,'Deposited ₹500 to 415287103','2026-12-11 12:13:09'),(23,'Deposited ₹500 to 415287103','2026-12-11 12:13:18'),(24,'Deposited ₹500 to 415287103','2026-12-11 12:13:25'),(25,'Withdrew ₹500 from 415287103','2026-12-11 12:13:40'),(26,'Withdrew ₹500 from 415287103','2026-12-11 12:13:51'),(27,'Withdrew ₹500 from 415287103','2026-12-11 12:13:58'),(28,'Transferred ₹1000 from 415287103 to 637409325','2026-12-11 12:15:38'),(29,'Transferred ₹500 from 415287103 to 637409325','2026-12-11 12:16:08'),(30,'PIN changed for account: 415287103','2026-12-11 12:16:39'),(31,'Deposited ₹500 to 415287103','2026-12-11 12:16:53'),(32,'ATM Login successful for account: 415287103','2026-12-11 12:24:40'),(33,'Transferred ₹500 from 415287103 to 637409325','2026-12-11 12:25:04'),(34,'ATM Login successful for account: 415287103','2026-12-11 12:42:58'),(35,'Deposited ₹500 to 415287103','2026-12-11 12:43:11'),(36,'Withdrew ₹500 from 415287103','2026-12-11 12:43:25'),(37,'ATM Login successful for account: 415287103','2026-12-11 12:48:02'),(38,'PIN changed for account: 415287103','2026-12-11 12:49:04'),(39,'Transferred ₹500 from 415287103 to 526398214','2026-12-11 12:50:00'),(40,'ATM Login successful for account: 415287103','2026-12-11 13:27:44'),(41,'Deposited ₹500 to 415287103','2026-12-11 13:27:54'),(42,'ATM Login successful for account: 415287103','2026-12-11 13:30:57'),(43,'Withdrew ₹500 from 415287103','2026-12-11 13:31:28'),(44,'Deposited ₹500 to 415287103','2026-12-11 13:31:52'),(45,'ACCOUNT REGISTRY - New Account No: 901405136 opened for Client ID: 2008','2026-12-11 13:49:19'),(46,'ATM Login successful for account: 901405136','2026-12-11 13:51:48'),(47,'ATM Login successful for account: 901405136','2026-12-11 14:04:13');
/*!40000 ALTER TABLE `audit_log` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `clients`
--

DROP TABLE IF EXISTS `clients`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `clients` (
  `client_id` int NOT NULL,
  `client_name` varchar(50) DEFAULT NULL,
  `email` varchar(50) NOT NULL,
  `phone_no` varchar(11) DEFAULT NULL,
  `address` text,
  `created_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`client_id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `phone_no` (`phone_no`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `clients`
--

LOCK TABLES `clients` WRITE;
/*!40000 ALTER TABLE `clients` DISABLE KEYS */;
INSERT INTO `clients` VALUES (2001,'Hari','hari@email.com','9876543210','Hyderabad, India','2026-07-03 13:38:43'),(2002,'Balu','balu@email.com','8765432109','Vizag, India','2026-07-03 13:38:43'),(2003,'Krishna','krishna@email.com','7654321098','Bangalore, India','2026-07-03 13:38:43'),(2004,'Swathi','swathi@email.com','6543210987','Vijayawada, India','2026-07-03 13:38:43'),(2005,'Sandhya','sandhya@email.com','5432109876','Chennai, India','2026-07-03 13:38:43'),(2006,'Kiran','kiran@email.com','4321098765','Tirupati, India','2026-07-03 13:38:43'),(2007,'Hari','hari810@gmail.com','3210987654','Guntur, India','2026-07-03 13:38:43'),(2008,'Anil','anil@gmail.com','9182883570','vizag,india','2026-12-11 13:45:30');
/*!40000 ALTER TABLE `clients` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `transactions`
--

DROP TABLE IF EXISTS `transactions`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `transactions` (
  `transaction_id` int NOT NULL AUTO_INCREMENT,
  `account_no` varchar(20) NOT NULL,
  `transaction_type` varchar(20) NOT NULL,
  `amount` decimal(15,2) DEFAULT NULL,
  `transaction_date` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`transaction_id`),
  KEY `idx_account_no` (`account_no`),
  CONSTRAINT `transactions_ibfk_1` FOREIGN KEY (`account_no`) REFERENCES `accounts` (`account_no`)
) ENGINE=InnoDB AUTO_INCREMENT=80 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `transactions`
--

LOCK TABLES `transactions` WRITE;
/*!40000 ALTER TABLE `transactions` DISABLE KEYS */;
INSERT INTO `transactions` VALUES (30,'415287103','Deposit',5000.00,'2026-07-03 14:04:32'),(31,'526398214','Deposit',12000.00,'2026-07-03 14:04:32'),(32,'637409325','Deposit',3500.00,'2026-07-03 14:04:32'),(33,'748510436','Withdrawal',8000.00,'2026-07-03 14:04:32'),(34,'859621547','Deposit',6000.00,'2026-07-03 14:04:32'),(35,'960732658','Withdrawal',4500.00,'2026-07-03 14:04:32'),(36,'171843769','Deposit',10000.00,'2026-07-03 14:04:32'),(37,'282954880','Deposit',4000.00,'2026-07-03 14:04:32'),(38,'393065991','Deposit',8500.00,'2026-07-03 14:04:32'),(39,'615287113','Withdrawal',5000.00,'2026-07-03 14:04:32'),(40,'726398224','Deposit',15000.00,'2026-07-03 14:04:32'),(41,'837509335','Deposit',2000.00,'2026-07-03 14:04:32'),(42,'948620446','Withdrawal',3500.00,'2026-07-03 14:04:32'),(45,'526398214','withdrawal',10000.00,'2026-07-04 16:58:53'),(46,'726398224','withdrawal',10000.00,'2026-07-04 17:01:10'),(49,'415287103','Deposit',500.00,'2026-11-25 17:25:55'),(50,'526398214','Withdrawal',2000.00,'2026-11-25 17:28:16'),(51,'415287103','DEPOSIT',100.00,'2026-12-11 09:05:56'),(52,'415287103','DEPOSIT',300.00,'2026-12-11 12:12:39'),(53,'415287103','DEPOSIT',500.00,'2026-12-11 12:12:51'),(54,'415287103','DEPOSIT',500.00,'2026-12-11 12:13:09'),(55,'415287103','DEPOSIT',500.00,'2026-12-11 12:13:18'),(56,'415287103','DEPOSIT',500.00,'2026-12-11 12:13:25'),(57,'415287103','WITHDRAW',500.00,'2026-12-11 12:13:40'),(58,'415287103','WITHDRAW',500.00,'2026-12-11 12:13:51'),(59,'415287103','WITHDRAW',500.00,'2026-12-11 12:13:58'),(64,'415287103','TRANSFER_OUT',1000.00,'2026-12-11 12:15:38'),(65,'637409325','TRANSFER_IN',1000.00,'2026-12-11 12:15:38'),(66,'415287103','TRANSFER_OUT',500.00,'2026-12-11 12:16:08'),(67,'637409325','TRANSFER_IN',500.00,'2026-12-11 12:16:08'),(68,'415287103','DEPOSIT',500.00,'2026-12-11 12:16:53'),(69,'415287103','TRANSFER_OUT',500.00,'2026-12-11 12:25:04'),(70,'637409325','TRANSFER_IN',500.00,'2026-12-11 12:25:04'),(73,'415287103','DEPOSIT',500.00,'2026-12-11 12:43:11'),(74,'415287103','WITHDRAW',500.00,'2026-12-11 12:43:25'),(75,'415287103','TRANSFER_OUT',500.00,'2026-12-11 12:50:00'),(76,'526398214','TRANSFER_IN',500.00,'2026-12-11 12:50:00'),(77,'415287103','DEPOSIT',500.00,'2026-12-11 13:27:54'),(78,'415287103','WITHDRAW',500.00,'2026-12-11 13:31:28'),(79,'415287103','DEPOSIT',500.00,'2026-12-11 13:31:52');
/*!40000 ALTER TABLE `transactions` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-11 23:21:27
