import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const mealPlans = sqliteTable("meal_plans", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  budgetLimit: integer("budget_limit").notNull(), // Dollar amount
  tdeeTarget: integer("tdee_target").notNull(), // Calories
  macroSplit: text("macro_split", { mode: 'json' }).notNull(), // { P: number, C: number, F: number } percentages
  preferences: text("preferences", { mode: 'json' }).notNull(), // Array of strings e.g., ["vegan", "no nuts"]
  
  // The AI generated JSON structures
  dailyPlans: text("daily_plans", { mode: 'json' }).notNull(),
  groceryList: text("grocery_list", { mode: 'json' }).notNull(),
  efficiencyMetrics: text("efficiency_metrics", { mode: 'json' }).notNull(),
  
  createdAt: integer("created_at", { mode: 'timestamp' }).$defaultFn(() => new Date()),
});

export const insertMealPlanSchema = createInsertSchema(mealPlans).omit({ 
  id: true, 
  createdAt: true,
  dailyPlans: true,
  groceryList: true,
  efficiencyMetrics: true
});

export type MealPlan = typeof mealPlans.$inferSelect;
export type InsertMealPlan = z.infer<typeof insertMealPlanSchema>;
