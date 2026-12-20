

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `is_premium` tinyint(1) DEFAULT 0,
  `premium_activated_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `email_verified` tinyint(1) DEFAULT 0,
  `verification_token` varchar(255) DEFAULT NULL,
  `reset_token` varchar(255) DEFAULT NULL,
  `reset_token_expires` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`),
  UNIQUE KEY `email` (`email`),
  KEY `idx_username` (`username`),
  KEY `idx_email` (`email`),
  KEY `idx_is_premium` (`is_premium`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;



DROP TABLE IF EXISTS `results`;
CREATE TABLE `results` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) DEFAULT NULL,
  `wpm` int(11) NOT NULL DEFAULT 0,
  `accuracy` float NOT NULL DEFAULT 0,
  `raw_wpm` int(11) DEFAULT 0,
  `consistency` int(11) DEFAULT 0,
  `errors_per_sec` float DEFAULT 0,
  `duration` int(11) DEFAULT 0,
  `test_time` int(11) DEFAULT 0,
  `test_type` varchar(10) DEFAULT 'time',
  `word_count` int(11) DEFAULT 0,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_wpm` (`wpm`),
  KEY `idx_accuracy` (`accuracy`),
  KEY `idx_test_type` (`test_type`),
  KEY `idx_test_time` (`test_time`),
  KEY `idx_word_count` (`word_count`),
  KEY `idx_created_at` (`created_at`),
  KEY `idx_results_user_wpm` (`user_id`,`wpm` DESC),
  KEY `idx_results_user_test` (`user_id`,`test_type`,`test_time`),
  CONSTRAINT `results_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


DROP TABLE IF EXISTS `sessions`;
CREATE TABLE `sessions` (
  `id` varchar(128) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `data` text,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `sessions_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;



CREATE INDEX IF NOT EXISTS `idx_users_premium_created` ON `users` (`is_premium`, `created_at`);
CREATE INDEX IF NOT EXISTS `idx_results_type_time_wpm` ON `results` (`test_type`, `test_time`, `wpm` DESC);
CREATE INDEX IF NOT EXISTS `idx_results_type_words_wpm` ON `results` (`test_type`, `word_count`, `wpm` DESC);
CREATE INDEX IF NOT EXISTS `idx_results_user_recent` ON `results` (`user_id`, `created_at` DESC);


ALTER TABLE `users` AUTO_INCREMENT = 2;
ALTER TABLE `results` AUTO_INCREMENT = 6;


COMMIT;


SELECT 'Database setup completed successfully!' as status;
SELECT COUNT(*) as user_count FROM users;
SELECT COUNT(*) as results_count FROM results;
SHOW TABLES;




