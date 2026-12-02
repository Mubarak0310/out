import { db } from "./db";
import { mealPlans, type InsertMealPlan, type MealPlan } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  createMealPlan(plan: InsertMealPlan & { dailyPlans: any, groceryList: any, efficiencyMetrics: any }): Promise<MealPlan>;
  getMealPlans(): Promise<MealPlan[]>;
  getMealPlan(id: number): Promise<MealPlan | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createMealPlan(plan: InsertMealPlan & { dailyPlans: any, groceryList: any, efficiencyMetrics: any }): Promise<MealPlan> {
    const [created] = await db.insert(mealPlans).values(plan).returning();
    return created;
  }

  async getMealPlans(): Promise<MealPlan[]> {
    return await db.select().from(mealPlans).orderBy(mealPlans.id);
  }

  async getMealPlan(id: number): Promise<MealPlan | undefined> {
    const [plan] = await db.select().from(mealPlans).where(eq(mealPlans.id, id));
    return plan;
  }
}

export const storage = new DatabaseStorage();
