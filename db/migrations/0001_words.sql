CREATE TABLE IF NOT EXISTS `words` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`word` text NOT NULL,
	`learning_sentence` text DEFAULT '' NOT NULL,
	`category` text NOT NULL,
	`priority` text DEFAULT 'low' NOT NULL,
	`more_info` text DEFAULT '' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);

CREATE TABLE IF NOT EXISTS `word_meanings` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`word_id` integer NOT NULL,
	`meaning` text NOT NULL,
	`example_sentence` text DEFAULT '' NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`word_id`) REFERENCES `words`(`id`) ON DELETE cascade
);
