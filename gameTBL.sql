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
-- Table structure for table `gameTBL`
--

CREATE TABLE `gameTBL` (
  `gameID` int(11) NOT NULL,
  `gameName` varchar(15) NOT NULL,
  `timeSave` timestamp NOT NULL DEFAULT current_timestamp(),
  `userID` int(11) NOT NULL,
  `inventoryID` int(11) NOT NULL,
  `shipID` int(11) NOT NULL,
  `characterID` int(11) NOT NULL,
  `eventID` int(11) NOT NULL,
  `timeTaken` int(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `gameTBL`
--

INSERT INTO `gameTBL` (`gameID`, `gameName`, `timeSave`, `userID`, `inventoryID`, `shipID`, `characterID`, `eventID`, `timeTaken`) VALUES
(1, 'test', '2025-03-26 00:27:16', 1, 1, 3, 41, 13, NULL),
(4, 'game', '2025-03-30 17:23:13', 3, 1, 1, 40, 13, 54),
(5, 'game', '2025-03-30 17:27:47', 3, 1, 1, 41, 1, NULL),
(9, 'game', '2025-03-30 18:14:57', 23, 15, 1, 41, 12, 230),
(10, 'game', '2025-03-30 18:15:48', 23, 16, 1, 41, 12, 230),
(11, 'game', '2025-03-30 18:16:30', 23, 17, 1, 41, 12, 230),
(12, 'game', '2025-03-30 18:16:49', 23, 18, 1, 41, 12, 230),
(13, 'game', '2025-03-30 18:17:29', 23, 19, 1, 41, 12, 230),
(14, 'game', '2025-03-30 18:18:15', 23, 20, 1, 41, 12, 230),
(15, 'game', '2025-03-30 19:08:13', 24, 21, 1, 41, 1, NULL),
(16, 'game', '2025-03-30 20:15:56', 25, 22, 1, 41, 1, NULL),
(17, 'game', '2025-03-30 20:38:52', 26, 23, 2, 40, 13, NULL),
(18, 'game', '2025-03-30 21:31:12', 27, 24, 1, 40, 12, 769),
(19, 'game', '2025-03-30 23:00:31', 27, 25, 3, 40, 13, 769),
(20, 'game', '2025-03-31 11:48:47', 1, 26, 1, 40, 2, NULL),
(21, 'game', '2025-03-31 12:21:42', 1, 27, 1, 41, 2, 0),
(22, 'game', '2025-03-31 12:21:47', 1, 28, 1, 41, 2, 0),
(23, 'game', '2025-03-31 12:22:37', 1, 29, 3, 40, 4, 52),
(24, 'game', '2025-03-31 13:05:46', 28, 30, 1, 40, 12, 210),
(25, 'game', '2025-03-31 13:37:41', 29, 31, 1, 40, 12, 318),
(26, 'game', '2025-03-31 13:44:30', 29, 32, 2, 40, 13, 238),
(27, 'game', '2025-03-31 13:52:58', 29, 33, 3, 40, 13, 43),
(28, 'game', '2025-03-31 13:55:11', 29, 34, 3, 40, 13, 64),
(29, 'game', '2025-03-31 14:02:10', 29, 35, 2, 40, 12, 221),
(30, 'game', '2025-03-31 14:12:57', 29, 36, 3, 40, 13, 128),
(31, 'game', '2025-03-31 14:16:45', 29, 37, 1, 41, 2, 0),
(32, 'game', '2025-03-31 14:19:49', 29, 38, 1, 41, 2, 0),
(33, 'game', '2025-03-31 18:07:29', 30, 39, 2, 40, 6, 328),
(34, 'game', '2025-03-31 18:14:39', 31, 40, 2, 40, 6, 18);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `gameTBL`
--
ALTER TABLE `gameTBL`
  ADD PRIMARY KEY (`gameID`),
  ADD KEY `userID` (`userID`),
  ADD KEY `inventoryID` (`inventoryID`),
  ADD KEY `shipID` (`shipID`),
  ADD KEY `eventID` (`eventID`),
  ADD KEY `fk_game_character` (`characterID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `gameTBL`
--
ALTER TABLE `gameTBL`
  MODIFY `gameID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `gameTBL`
--
ALTER TABLE `gameTBL`
  ADD CONSTRAINT `fk_game_character` FOREIGN KEY (`characterID`) REFERENCES `characterTBL` (`characterID`) ON DELETE CASCADE,
  ADD CONSTRAINT `gameTBL_ibfk_1` FOREIGN KEY (`userID`) REFERENCES `usersTBL` (`userID`),
  ADD CONSTRAINT `gameTBL_ibfk_2` FOREIGN KEY (`inventoryID`) REFERENCES `inventoryTBL` (`inventoryID`),
  ADD CONSTRAINT `gameTBL_ibfk_3` FOREIGN KEY (`shipID`) REFERENCES `shipTBL` (`shipID`),
  ADD CONSTRAINT `gameTBL_ibfk_5` FOREIGN KEY (`eventID`) REFERENCES `eventTBL` (`eventID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
