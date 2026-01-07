export * from "./models/auth";
import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { users } from "./models/auth";
import { relations } from "drizzle-orm";

export const carbonProfiles = pgTable("carbon_profiles", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(), // One profile per user
  transport: text("transport").notNull(), // car, bike, bus, metro
  diet: text("diet").notNull(), // veg, mixed, heavy_meat
  energy: text("energy").notNull(), // low, medium, high
  shopping: text("shopping").notNull(), // low, medium, high
  totalCarbon: integer("total_carbon").notNull(),
  breakdown: jsonb("breakdown").notNull(), // { transport: 10, diet: 20 ... }
  greenCredits: integer("green_credits").default(0),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const insertCarbonProfileSchema = createInsertSchema(carbonProfiles).omit({
  id: true,
  lastUpdated: true,
  greenCredits: true,
  totalCarbon: true, 
  breakdown: true,   
});

export const onboardingSchema = z.object({
  transport: z.enum(["car", "bike", "bus", "metro"]),
  diet: z.enum(["veg", "mixed", "heavy_meat"]),
  energy: z.enum(["low", "medium", "high"]),
  shopping: z.enum(["low", "medium", "high"]),
});

export type CarbonProfile = typeof carbonProfiles.$inferSelect;
export type OnboardingInput = z.infer<typeof onboardingSchema>;
