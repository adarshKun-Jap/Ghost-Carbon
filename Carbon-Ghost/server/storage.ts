import { db } from "./db";
import { carbonProfiles, type CarbonProfile, type OnboardingInput } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProfile(userId: string): Promise<CarbonProfile | undefined>;
  createOrUpdateProfile(userId: string, data: OnboardingInput, calculations: { total: number, breakdown: any, credits: number }): Promise<CarbonProfile>;
}

export class DatabaseStorage implements IStorage {
  async getProfile(userId: string): Promise<CarbonProfile | undefined> {
    const [profile] = await db.select().from(carbonProfiles).where(eq(carbonProfiles.userId, userId));
    return profile;
  }

  async createOrUpdateProfile(userId: string, data: OnboardingInput, calculations: { total: number, breakdown: any, credits: number }): Promise<CarbonProfile> {
    const [profile] = await db.insert(carbonProfiles).values({
      userId,
      ...data,
      totalCarbon: calculations.total,
      breakdown: calculations.breakdown,
      greenCredits: calculations.credits,
    }).onConflictDoUpdate({
      target: carbonProfiles.userId,
      set: {
        ...data,
        totalCarbon: calculations.total,
        breakdown: calculations.breakdown,
        greenCredits: calculations.credits,
        lastUpdated: new Date(),
      }
    }).returning();
    return profile;
  }
}

export const storage = new DatabaseStorage();
