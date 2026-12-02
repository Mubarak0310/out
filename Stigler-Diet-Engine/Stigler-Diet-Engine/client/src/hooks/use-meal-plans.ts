import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { z } from "zod";

// --- Types based on expected JSON structures ---
export interface Meal {
  name: string;
  calories: number;
  macros: { P: number; C: number; F: number };
  cost: number;
  estimatedCost?: number;
  ingredients?: string[];
  items?: string[];
}

export interface DailyPlan {
  day: string;
  total_cost?: number;
  totalCost?: number;
  total_calories?: number;
  totalCalories?: number;
  meals: Meal[];
}

export interface GroceryItem {
  item: string;
  quantity: string;
  estimated_price?: number;
  estimatedPrice?: number;
}

export interface EfficiencyMetric {
  food: string;
  reason: string;
  ratio: number;
}

// Extends the schema to strongly type the JSON fields
export type MealPlanRecord = {
  id: number;
  budgetLimit: number;
  tdeeTarget: number;
  macroSplit: { P: number; C: number; F: number };
  preferences: string[];
  dailyPlans: DailyPlan[];
  groceryList: GroceryItem[];
  efficiencyMetrics: { keyChoices: EfficiencyMetric[] };
  createdAt: string | Date;
};

// Logging parser helper
function parseWithLogging<T>(schema: z.ZodSchema<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error(`[Zod] ${label} validation failed:`, result.error.format());
    // We'll return data as T anyway to avoid completely breaking the UI if AI output slightly varies
    // In a strict environment, we would throw result.error
    return data as T;
  }
  return result.data;
}

export function useMealPlans() {
  return useQuery({
    queryKey: [api.mealPlans.list.path],
    queryFn: async () => {
      const res = await fetch(api.mealPlans.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch meal plans");
      const data = await res.json();
      return parseWithLogging(api.mealPlans.list.responses[200], data, "mealPlans.list") as MealPlanRecord[];
    },
  });
}

export function useMealPlan(id: number) {
  return useQuery({
    queryKey: [api.mealPlans.get.path, id],
    queryFn: async () => {
      if (!id || isNaN(id)) return null;
      const url = buildUrl(api.mealPlans.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch meal plan");
      const data = await res.json();
      return parseWithLogging(api.mealPlans.get.responses[200], data, "mealPlans.get") as MealPlanRecord;
    },
    enabled: !!id,
  });
}

export function useCreateMealPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: z.infer<typeof api.mealPlans.create.input>) => {
      const validated = api.mealPlans.create.input.parse(data);
      const res = await fetch(api.mealPlans.create.path, {
        method: api.mealPlans.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = await res.json();
          throw new Error(error.message || "Validation failed");
        }
        throw new Error("Failed to generate plan");
      }

      const responseData = await res.json();
      return parseWithLogging(api.mealPlans.create.responses[201], responseData, "mealPlans.create") as MealPlanRecord;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.mealPlans.list.path] });
    },
  });
}
