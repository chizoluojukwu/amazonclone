CREATE TABLE IF NOT EXISTS `USERS` (
    `id` VARCHAR(80) NOT NULL,
    `email` VARCHAR(30) NOT NULL,
    `password` VARCHAR(80) NOT NULL
) ENGINE=MyISAM AUTO_INCREMENT=2 DEFAULT CHARSET=utf8;

INSERT INTO `USERS` VALUES ('6', 'test2@gmail.com', 'testpass')

SELECT `id`, `email`, `password` FROM USERS WHERE `id`= '5' AND `email`= 'test2@gmail.com' ;

-- DELETE FROM `USERS` WHERE id = 'cc134093-1086-4338-9b8d-b6d895ac6d35'
DELETE FROM `USERS`;

-- DROP TABLE `USERS`;