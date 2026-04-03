CREATE TABLE `blog_posts` (
	`id` varchar(64) NOT NULL,
	`title` text NOT NULL,
	`description` text NOT NULL,
	`urlSlug` varchar(255) NOT NULL,
	`imageUrl` text,
	`imageAltText` text,
	`categories` text NOT NULL DEFAULT ('[]'),
	`blogId` varchar(64) NOT NULL,
	`blogName` varchar(255) NOT NULL,
	`status` varchar(32) NOT NULL DEFAULT 'PUBLISHED',
	`publishedAt` timestamp NOT NULL,
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`syncedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `blog_posts_id` PRIMARY KEY(`id`)
);
