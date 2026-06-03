-- MySQL dump 10.13  Distrib 8.4.8, for Linux (x86_64)
--
-- Host: localhost    Database: edutainer_hrms
-- ------------------------------------------------------
-- Server version	8.4.8-0ubuntu1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `attendance`
--

DROP TABLE IF EXISTS `attendance`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `attendance` (
  `id` int NOT NULL AUTO_INCREMENT,
  `emp_id` int NOT NULL,
  `date` date NOT NULL,
  `check_in_time` time DEFAULT NULL COMMENT 'NULL until employee clocks in',
  `check_out_time` time DEFAULT NULL COMMENT 'NULL until employee clocks out',
  `status` enum('present','absent','half_day') NOT NULL DEFAULT 'absent',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_attendance_emp_date` (`emp_id`,`date`) COMMENT 'One record per employee per day',
  CONSTRAINT `fk_att_employee` FOREIGN KEY (`emp_id`) REFERENCES `employees` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=279 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Daily attendance log';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `attendance`
--

LOCK TABLES `attendance` WRITE;
/*!40000 ALTER TABLE `attendance` DISABLE KEYS */;
INSERT INTO `attendance` VALUES (275,20,'2026-06-01','16:53:37',NULL,'present'),(276,18,'2026-06-01','17:43:58',NULL,'present'),(277,20,'2026-06-02','01:37:01',NULL,'present'),(278,18,'2026-06-02','01:37:44',NULL,'present');
/*!40000 ALTER TABLE `attendance` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `employees`
--

DROP TABLE IF EXISTS `employees`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `employees` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL COMMENT 'Always store via password_hash()',
  `phone` varchar(20) DEFAULT NULL,
  `department` varchar(100) DEFAULT NULL COMMENT 'e.g. Web Development, Marketing',
  `role` enum('admin','employee') NOT NULL DEFAULT 'employee',
  `status` enum('active','inactive') NOT NULL DEFAULT 'active' COMMENT 'Set to inactive instead of deleting',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_employee_email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Login and profile data for all staff';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `employees`
--

LOCK TABLES `employees` WRITE;
/*!40000 ALTER TABLE `employees` DISABLE KEYS */;
INSERT INTO `employees` VALUES (16,'Admin','admin@hrms.com','$2b$12$KavvgKlpGbeQvx3qM7b73egp1qu9BQXMeBGw521eKvIPciZpoWo2S','9909909900','IT','admin','active','2026-06-01 15:21:38'),(18,'Karthik','karthik@hrms.com','$2y$12$icbiQQxAVgeuUejc//xxou8YAPpMiupxzAsCk2Tm4xZdwHG.zkQea','8808808800','Accounting','employee','active','2026-06-01 15:39:15'),(19,'Chaya','chaya@hrms.com','$2y$12$6IedmSm6tpcNoxv5O5Ds0OInr1PJhLPrLgt1uthWJ7P3ffvx8xMMa','9908852789','IT','employee','active','2026-06-01 15:44:03'),(20,'Joyston','joyston@hrms.com','$2y$12$jdlS8a9sRQfk0pFLMfXCLuOVQglJTMnv3uRoqXYML2iS7XvtnRZoe','7707707700','Accounting','employee','active','2026-06-01 15:45:21');
/*!40000 ALTER TABLE `employees` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leave_applications`
--

DROP TABLE IF EXISTS `leave_applications`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leave_applications` (
  `id` int NOT NULL AUTO_INCREMENT,
  `emp_id` int NOT NULL,
  `leave_type_id` int NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `total_days` int NOT NULL COMMENT 'Calculated by PHP/React before insert',
  `reason` text,
  `status` enum('pending','approved','rejected') NOT NULL DEFAULT 'pending',
  `applied_on` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_la_employee` (`emp_id`),
  KEY `fk_la_leave_type` (`leave_type_id`),
  CONSTRAINT `fk_la_employee` FOREIGN KEY (`emp_id`) REFERENCES `employees` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_la_leave_type` FOREIGN KEY (`leave_type_id`) REFERENCES `leave_types` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=14 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Leave requests submitted by employees';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leave_applications`
--

LOCK TABLES `leave_applications` WRITE;
/*!40000 ALTER TABLE `leave_applications` DISABLE KEYS */;
INSERT INTO `leave_applications` VALUES (10,20,2,'2026-06-03','2026-06-03',1,'Fever','approved','2026-06-01 16:54:44'),(11,20,1,'2026-06-05','2026-06-05',1,'Function','approved','2026-06-01 16:58:36'),(12,20,1,'2026-06-06','2026-06-06',1,' work','pending','2026-06-01 17:24:44'),(13,18,1,'2026-06-05','2026-06-05',1,'fever','rejected','2026-06-01 17:41:38');
/*!40000 ALTER TABLE `leave_applications` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leave_balances`
--

DROP TABLE IF EXISTS `leave_balances`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leave_balances` (
  `id` int NOT NULL AUTO_INCREMENT,
  `emp_id` int NOT NULL,
  `leave_type_id` int NOT NULL,
  `total_days` int NOT NULL DEFAULT '0' COMMENT 'Quota assigned for the year',
  `used_days` int NOT NULL DEFAULT '0' COMMENT 'Incremented on approval',
  `remaining_days` int NOT NULL DEFAULT '0' COMMENT 'Can also be derived: total_days - used_days',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_balance_emp_type` (`emp_id`,`leave_type_id`),
  KEY `fk_lb_leave_type` (`leave_type_id`),
  CONSTRAINT `fk_lb_employee` FOREIGN KEY (`emp_id`) REFERENCES `employees` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_lb_leave_type` FOREIGN KEY (`leave_type_id`) REFERENCES `leave_types` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=55 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Annual leave quota per employee per type';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leave_balances`
--

LOCK TABLES `leave_balances` WRITE;
/*!40000 ALTER TABLE `leave_balances` DISABLE KEYS */;
INSERT INTO `leave_balances` VALUES (43,20,1,12,3,9),(44,19,1,12,0,12),(45,18,1,12,0,12),(46,16,1,12,0,12),(47,20,2,10,1,9),(48,19,2,10,0,10),(49,18,2,10,0,10),(50,16,2,10,0,10),(51,20,3,0,0,0),(52,19,3,0,0,0),(53,18,3,0,0,0),(54,16,3,0,0,0);
/*!40000 ALTER TABLE `leave_balances` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `leave_types`
--

DROP TABLE IF EXISTS `leave_types`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `leave_types` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL COMMENT 'e.g. Casual Leave, Sick Leave, Loss of Pay',
  `default_days` int NOT NULL DEFAULT '0' COMMENT 'Days granted per year',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci COMMENT='Leave category definitions';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `leave_types`
--

LOCK TABLES `leave_types` WRITE;
/*!40000 ALTER TABLE `leave_types` DISABLE KEYS */;
INSERT INTO `leave_types` VALUES (1,'Casual Leave',12),(2,'Sick Leave',10),(3,'Loss of Pay',0);
/*!40000 ALTER TABLE `leave_types` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-06-02 17:49:06
