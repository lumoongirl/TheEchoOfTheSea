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

-- --------------------------------------------------------

--
-- Table structure for table `statsTBL`
--

CREATE TABLE `statsTBL` (
  `statsID` int(11) NOT NULL,
  `statName` varchar(15) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `statsTBL`
--

INSERT INTO `statsTBL` (`statsID`, `statName`) VALUES
(0, 'Default Stats'),
(1, 'Navigation'),
(2, 'Battling'),
(3, 'Minigames'),
(4, 'Default Stats'),
(6, 'Default Stats');

-- --------------------------------------------------------

--
-- Table structure for table `userPreferencesTBL`
--

CREATE TABLE `userPreferencesTBL` (
  `userID` int(11) NOT NULL,
  `contrastMode` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `userPreferencesTBL`
--

INSERT INTO `userPreferencesTBL` (`userID`, `contrastMode`) VALUES
(1, 0),
(2, 0),
(3, 0),
(18, 1),
(19, 0),
(20, 0),
(21, 0),
(22, 0),
(23, 0),
(24, 0),
(25, 0),
(26, 0),
(27, 0),
(28, 0),
(29, 1),
(30, 0),
(31, 0);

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
-- Indexes for table `characterTBL`
--
ALTER TABLE `characterTBL`
  ADD PRIMARY KEY (`characterID`),
  ADD KEY `characterTBL_ibfk_1` (`statsID`);

--
-- Indexes for table `eventTBL`
--
ALTER TABLE `eventTBL`
  ADD PRIMARY KEY (`eventID`);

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
-- Indexes for table `inventoryTBL`
--
ALTER TABLE `inventoryTBL`
  ADD PRIMARY KEY (`inventoryID`),
  ADD KEY `fk_inventory_user` (`userID`);

--
-- Indexes for table `itemsTBL`
--
ALTER TABLE `itemsTBL`
  ADD PRIMARY KEY (`itemID`),
  ADD KEY `inventoryID` (`inventoryID`);

--
-- Indexes for table `shipTBL`
--
ALTER TABLE `shipTBL`
  ADD PRIMARY KEY (`shipID`);

--
-- Indexes for table `statsTBL`
--
ALTER TABLE `statsTBL`
  ADD PRIMARY KEY (`statsID`);

--
-- Indexes for table `userPreferencesTBL`
--
ALTER TABLE `userPreferencesTBL`
  ADD PRIMARY KEY (`userID`);

--
-- Indexes for table `usersTBL`
--
ALTER TABLE `usersTBL`
  ADD PRIMARY KEY (`userID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `characterTBL`
--
ALTER TABLE `characterTBL`
  MODIFY `characterID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- AUTO_INCREMENT for table `eventTBL`
--
ALTER TABLE `eventTBL`
  MODIFY `eventID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `gameTBL`
--
ALTER TABLE `gameTBL`
  MODIFY `gameID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT for table `inventoryTBL`
--
ALTER TABLE `inventoryTBL`
  MODIFY `inventoryID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT for table `itemsTBL`
--
ALTER TABLE `itemsTBL`
  MODIFY `itemID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `shipTBL`
--
ALTER TABLE `shipTBL`
  MODIFY `shipID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `usersTBL`
--
ALTER TABLE `usersTBL`
  MODIFY `userID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `characterTBL`
--
ALTER TABLE `characterTBL`
  ADD CONSTRAINT `characterTBL_ibfk_1` FOREIGN KEY (`statsID`) REFERENCES `statsTBL` (`statsID`) ON DELETE CASCADE;

--
-- Constraints for table `gameTBL`
--
ALTER TABLE `gameTBL`
  ADD CONSTRAINT `fk_game_character` FOREIGN KEY (`characterID`) REFERENCES `characterTBL` (`characterID`) ON DELETE CASCADE,
  ADD CONSTRAINT `gameTBL_ibfk_1` FOREIGN KEY (`userID`) REFERENCES `usersTBL` (`userID`),
  ADD CONSTRAINT `gameTBL_ibfk_2` FOREIGN KEY (`inventoryID`) REFERENCES `inventoryTBL` (`inventoryID`),
  ADD CONSTRAINT `gameTBL_ibfk_3` FOREIGN KEY (`shipID`) REFERENCES `shipTBL` (`shipID`),
  ADD CONSTRAINT `gameTBL_ibfk_5` FOREIGN KEY (`eventID`) REFERENCES `eventTBL` (`eventID`);

--
-- Constraints for table `inventoryTBL`
--
ALTER TABLE `inventoryTBL`
  ADD CONSTRAINT `fk_inventory_user` FOREIGN KEY (`userID`) REFERENCES `usersTBL` (`userID`) ON DELETE CASCADE;

--
-- Constraints for table `itemsTBL`
--
ALTER TABLE `itemsTBL`
  ADD CONSTRAINT `itemsTBL_ibfk_1` FOREIGN KEY (`inventoryID`) REFERENCES `inventoryTBL` (`inventoryID`);

--
-- Constraints for table `userPreferencesTBL`
--
ALTER TABLE `userPreferencesTBL`
  ADD CONSTRAINT `userPreferencesTBL_ibfk_1` FOREIGN KEY (`userID`) REFERENCES `usersTBL` (`userID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
