import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// TODO: Add your tables here

/**
 * Cached blog posts fetched from GoHighLevel.
 * Synced hourly via the GHL Private Integration API.
 */
export const blogPosts = mysqlTable("blog_posts", {
  id: varchar("id", { length: 64 }).primaryKey(), // GHL _id
  title: text("title").notNull(),
  description: text("description").notNull(),
  urlSlug: varchar("urlSlug", { length: 255 }).notNull(),
  imageUrl: text("imageUrl"),
  imageAltText: text("imageAltText"),
  categories: text("categories").notNull().default("[]"), // JSON array
  blogId: varchar("blogId", { length: 64 }).notNull(),
  blogName: varchar("blogName", { length: 255 }).notNull(),
  status: varchar("status", { length: 32 }).notNull().default("PUBLISHED"),
  publishedAt: timestamp("publishedAt").notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  syncedAt: timestamp("syncedAt").defaultNow().notNull(),
});

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = typeof blogPosts.$inferInsert;