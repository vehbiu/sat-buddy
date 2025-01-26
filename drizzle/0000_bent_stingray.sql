CREATE TABLE `sat-buddy_question` (
	`id` varchar(50) NOT NULL,
	`qtype` enum('math','english') NOT NULL,
	`type` enum('mcq','spr') NOT NULL,
	`content` longtext,
	`prompt` text,
	`stimulus` longtext,
	`rationale` longtext NOT NULL,
	`difficulty` enum('E','M','H'),
	`options` json,
	`answers` json,
	`created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
	`updated_at` timestamp ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `sat-buddy_question_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE INDEX `type_idx` ON `sat-buddy_question` (`type`);--> statement-breakpoint
CREATE INDEX `difficulty_idx` ON `sat-buddy_question` (`difficulty`);