import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const notes = sqliteTable("notes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  content: text("content").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const words = sqliteTable("words", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  word: text("word").notNull(),
  learningSentence: text("learning_sentence").notNull().default(""),
  category: text("category").notNull(),
  priority: text("priority", { enum: ["high", "low"] }).notNull().default("low"),
  moreInfo: text("more_info").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const wordMeanings = sqliteTable("word_meanings", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  wordId: integer("word_id")
    .notNull()
    .references(() => words.id, { onDelete: "cascade" }),
  meaning: text("meaning").notNull(),
  exampleSentence: text("example_sentence").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0),
});

export type Note = typeof notes.$inferSelect;
export type NewNote = typeof notes.$inferInsert;

export type Word = typeof words.$inferSelect;
export type NewWord = typeof words.$inferInsert;

export type WordMeaning = typeof wordMeanings.$inferSelect;
export type NewWordMeaning = typeof wordMeanings.$inferInsert;

export type WordPriority = Word["priority"];
