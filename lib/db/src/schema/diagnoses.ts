import { pgTable, text, serial, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const diagnosesTable = pgTable("diagnoses", {
  id: serial("id").primaryKey(),
  diagnosisId: text("diagnosis_id").notNull().unique(),
  symptoms: jsonb("symptoms").notNull().$type<string[]>(),
  age: integer("age"),
  gender: text("gender"),
  bloodPressure: text("blood_pressure"),
  symptomText: text("symptom_text"),
  predictions: jsonb("predictions").notNull().$type<object[]>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertDiagnosisSchema = createInsertSchema(diagnosesTable).omit({ id: true, createdAt: true });
export type InsertDiagnosis = z.infer<typeof insertDiagnosisSchema>;
export type Diagnosis = typeof diagnosesTable.$inferSelect;
