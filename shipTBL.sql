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
-- Table structure for table `shipTBL`
--

CREATE TABLE `shipTBL` (
  `shipID` int(11) NOT NULL,
  `shipName` varchar(15) NOT NULL,
  `shipCondition` varchar(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `shipTBL`
--

INSERT INTO `shipTBL` (`shipID`, `shipName`, `shipCondition`) VALUES
(1, 'Black Pearl', 'Good'),
(2, 'Voyager', 'Good'),
(3, 'Golden Horizon', 'Good'),
(4, 'No Ship', 'None');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `shipTBL`
--
ALTER TABLE `shipTBL`
  ADD PRIMARY KEY (`shipID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `shipTBL`
--
ALTER TABLE `shipTBL`
  MODIFY `shipID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
