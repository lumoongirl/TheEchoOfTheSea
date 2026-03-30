-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Mar 31, 2025 at 08:03 PM
-- Server version: 10.5.28-MariaDB-0+deb11u1
-- PHP Version: 8.1.27

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `CSC1034_CW_30`
--

-- --------------------------------------------------------

--
-- Table structure for table `inventoryTBL`
--

CREATE TABLE `inventoryTBL` (
  `inventoryID` int(11) NOT NULL,
  `userID` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `inventoryTBL`
--

INSERT INTO `inventoryTBL` (`inventoryID`, `userID`) VALUES
(1, 1),
(2, 1),
(26, 1),
(27, 1),
(28, 1),
(29, 1),
(3, 23),
(4, 23),
(5, 23),
(6, 23),
(7, 23),
(8, 23),
(9, 23),
(10, 23),
(11, 23),
(12, 23),
(13, 23),
(14, 23),
(15, 23),
(16, 23),
(17, 23),
(18, 23),
(19, 23),
(20, 23),
(21, 24),
(22, 25),
(23, 26),
(24, 27),
(25, 27),
(30, 28),
(31, 29),
(32, 29),
(33, 29),
(34, 29),
(35, 29),
(36, 29),
(37, 29),
(38, 29),
(39, 30),
(40, 31);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `inventoryTBL`
--
ALTER TABLE `inventoryTBL`
  ADD PRIMARY KEY (`inventoryID`),
  ADD KEY `fk_inventory_user` (`userID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `inventoryTBL`
--
ALTER TABLE `inventoryTBL`
  MODIFY `inventoryID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `inventoryTBL`
--
ALTER TABLE `inventoryTBL`
  ADD CONSTRAINT `fk_inventory_user` FOREIGN KEY (`userID`) REFERENCES `usersTBL` (`userID`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
