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
-- Table structure for table `usersTBL`
--

CREATE TABLE `usersTBL` (
  `userID` int(11) NOT NULL,
  `username` varchar(15) DEFAULT NULL,
  `password` varchar(64) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `usersTBL`
--

INSERT INTO `usersTBL` (`userID`, `username`, `password`) VALUES
(1, 'BCooke', '123Dork'),
(2, 'ILeite', 'RandomPass4567'),
(3, 'LRaf', 'newPassword123'),
(18, 'layla', 'pass'),
(19, 'beans', 'baconbits'),
(20, 'abi', 'choochoo'),
(21, 'lalala', 'hi'),
(22, 'ines', 'hi'),
(23, 'kww', 'well'),
(24, 'lisa', '123'),
(25, 'hi', '123'),
(26, 'aoife', '123'),
(27, 'diogo', 'pass098'),
(28, 'myShayla', 'Koko'),
(29, 'Win', 'Winwin'),
(30, 'lisa90', 'pass123'),
(31, 'hannah', '123');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `usersTBL`
--
ALTER TABLE `usersTBL`
  ADD PRIMARY KEY (`userID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `usersTBL`
--
ALTER TABLE `usersTBL`
  MODIFY `userID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
