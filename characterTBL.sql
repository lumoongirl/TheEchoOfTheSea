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
-- Table structure for table `characterTBL`
--

CREATE TABLE `characterTBL` (
  `characterID` int(11) NOT NULL,
  `characterName` varchar(50) NOT NULL,
  `statsID` int(11) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `characterTBL`
--

INSERT INTO `characterTBL` (`characterID`, `characterName`, `statsID`) VALUES
(40, 'Morgan Leclair', 0),
(41, 'Scarlett McShane', 0),
(42, 'Riley Hook', 0),
(43, 'No Character', 0);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `characterTBL`
--
ALTER TABLE `characterTBL`
  ADD PRIMARY KEY (`characterID`),
  ADD KEY `characterTBL_ibfk_1` (`statsID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `characterTBL`
--
ALTER TABLE `characterTBL`
  MODIFY `characterID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `characterTBL`
--
ALTER TABLE `characterTBL`
  ADD CONSTRAINT `characterTBL_ibfk_1` FOREIGN KEY (`statsID`) REFERENCES `statsTBL` (`statsID`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
