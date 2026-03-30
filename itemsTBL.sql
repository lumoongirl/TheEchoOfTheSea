-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Mar 31, 2025 at 08:04 PM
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
-- Table structure for table `itemsTBL`
--

CREATE TABLE `itemsTBL` (
  `itemID` int(11) NOT NULL,
  `itemName` varchar(25) NOT NULL,
  `inventoryID` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `itemsTBL`
--

INSERT INTO `itemsTBL` (`itemID`, `itemName`, `inventoryID`) VALUES
(1, 'Key1', 1),
(2, 'Key2', NULL),
(3, 'Key3', NULL),
(4, 'Fang', NULL),
(5, 'Heart of The Sea', NULL);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `itemsTBL`
--
ALTER TABLE `itemsTBL`
  ADD PRIMARY KEY (`itemID`),
  ADD KEY `inventoryID` (`inventoryID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `itemsTBL`
--
ALTER TABLE `itemsTBL`
  MODIFY `itemID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `itemsTBL`
--
ALTER TABLE `itemsTBL`
  ADD CONSTRAINT `itemsTBL_ibfk_1` FOREIGN KEY (`inventoryID`) REFERENCES `inventoryTBL` (`inventoryID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
