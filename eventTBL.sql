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
-- Table structure for table `eventTBL`
--

CREATE TABLE `eventTBL` (
  `eventID` int(11) NOT NULL,
  `eventName` varchar(15) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `eventTBL`
--

INSERT INTO `eventTBL` (`eventID`, `eventName`) VALUES
(1, 'A New Journey'),
(2, 'Character'),
(3, 'ShipSelection'),
(4, 'NorthOrSouth'),
(5, 'SeaMonster'),
(6, 'Pirates'),
(7, 'WinMinigames'),
(8, 'Tavern'),
(9, 'Cave'),
(10, 'Fight'),
(11, 'WonFight'),
(12, 'Victory'),
(13, 'Lose');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `eventTBL`
--
ALTER TABLE `eventTBL`
  ADD PRIMARY KEY (`eventID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `eventTBL`
--
ALTER TABLE `eventTBL`
  MODIFY `eventID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
