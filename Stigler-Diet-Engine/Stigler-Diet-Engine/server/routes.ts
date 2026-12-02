import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY || "",
  baseURL: "https://api.groq.com/openai/v1",
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.mealPlans.list.path, async (req, res) => {
    const plans = await storage.getMealPlans();
    res.json(plans);
  });

  app.get(api.mealPlans.get.path, async (req, res) => {
    const plan = await storage.getMealPlan(Number(req.params.id));
    if (!plan) {
      return res.status(404).json({ message: "Meal plan not found" });
    }
    res.json(plan);
  });

  app.post(api.mealPlans.create.path, async (req, res) => {
    try {
      const input = api.mealPlans.create.input.parse(req.body);

      const prompt = `
You are a Nutrition & Cost Optimization Engine. Your goal is to solve the "Stigler Diet" problem using modern nutritional standards and real-time data.
Generate a mathematically optimized 7-day meal plan based on the user's TDEE, macronutrient splits, dietary restrictions, and a strict daily/weekly budget.

Optimization Constraints:
- Budget First: Priority is given to high-nutrient, low-cost staples.
- Nutritional Floor: Must meet 100% of the TDEE-calculated calories and specific Protein/Carb/Fat ratios.
- Efficiency Score: Evaluate foods based on "Nutrient Density per Dollar."
- Variety: Avoid repetitive "monomeals" unless specifically requested, ensuring a mix of micronutrients.

Input Parameters:
- Budget Limit: $${input.budgetLimit}
- TDEE Target: ${input.tdeeTarget} kcal
- Macro Split: ${input.macroSplit.P}% Protein, ${input.macroSplit.C}% Carbs, ${input.macroSplit.F}% Fat
- Preferences/Restrictions: ${input.preferences.join(", ")}

Output Requirement:
Return ONLY a structured JSON object exactly matching this schema:
{
  "dailyPlans": [
    {
      "day": 1,
      "meals": [
        { "name": "Breakfast", "items": ["Item 1"], "calories": 500, "cost": 1.50 }
      ],
      "totalCost": 5.50,
      "totalCalories": 2000
    }
  ],
  "groceryList": [
    { "item": "Oats", "quantity": "1 kg", "estimatedPrice": 2.50 }
  ],
  "efficiencyMetrics": {
    "reasoning": "Explain the cost-to-nutrient choices.",
    "keyChoices": [
      {
        "food": "Oats",
        "reason": "High calorie and protein per dollar.",
        "ratio": 150.5
      }
    ]
  }
}
Tone: Data-driven, clinical, and precise. No conversational filler. Return only JSON.
`;

      const aiResponse = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: "You are a specialized JSON-only nutrition optimization API." },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" }
      });

      const aiDataText = aiResponse.choices[0].message.content;
      if (!aiDataText) {
        throw new Error("AI returned empty response");
      }

      const aiData = JSON.parse(aiDataText);

      const plan = await storage.createMealPlan({
        ...input,
        dailyPlans: aiData.dailyPlans || aiData.daily_plans,
        groceryList: aiData.groceryList || aiData.grocery_list,
        efficiencyMetrics: aiData.efficiencyMetrics || aiData.efficiency_metrics,
      });

      res.status(201).json(plan);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      console.error("AI Generation Error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
