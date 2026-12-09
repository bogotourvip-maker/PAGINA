import { jsonb, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"
import type { BlogSection } from "@/lib/blog"

export const newsPosts = pgTable("news_posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  category: text("category").notNull().default("Noticias"),
  content: jsonb("content").$type<BlogSection[]>().notNull(),
  metaTitle: text("meta_title").notNull(),
  metaDescription: text("meta_description").notNull(),
  keywords: text("keywords")
    .array()
    .notNull()
    .default(sql`'{}'::text[]`),
  sourceTitle: text("source_title").notNull(),
  sourceName: text("source_name"),
  sourceUrl: text("source_url").notNull().unique(),
  sourcePublishedAt: timestamp("source_published_at", { withTimezone: true }),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
})

export type NewsPost = typeof newsPosts.$inferSelect
