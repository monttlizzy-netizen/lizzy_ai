import { pgTable, text, serial, timestamp, jsonb, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const resourcesTable = pgTable("resources", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  resourceType: text("resource_type").notNull(),
  curriculum: text("curriculum").notNull(),
  grade: text("grade").notNull(),
  studentAge: text("student_age"),
  englishLevel: text("english_level"),
  topic: text("topic").notNull(),
  lessonDuration: text("lesson_duration"),
  specialInstructions: text("special_instructions"),
  content: jsonb("content").notNull(),
  isFavourite: boolean("is_favourite").default(false).notNull(),
  folderId: integer("folder_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertResourceSchema = createInsertSchema(resourcesTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertResource = z.infer<typeof insertResourceSchema>;
export type Resource = typeof resourcesTable.$inferSelect;
