import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Layout } from "@/components/layout";
import { ClinicalLoader } from "@/components/clinical-loader";
import { useCreateMealPlan } from "@/hooks/use-meal-plans";
import { AlertCircle, Terminal, X } from "lucide-react";

// Form validation schema based on the API contract
const generateSchema = z.object({
  budgetLimit: z.coerce.number().min(10, "Minimum budget is $10").max(500, "Maximum budget is $500"),
  tdeeTarget: z.coerce.number().min(1200, "Minimum TDEE is 1200").max(5000, "Maximum TDEE is 5000"),
  macroSplit: z.object({
    P: z.coerce.number().min(10).max(80),
    C: z.coerce.number().min(10).max(80),
    F: z.coerce.number().min(10).max(80),
  }),
}).refine(data => {
  return data.macroSplit.P + data.macroSplit.C + data.macroSplit.F === 100;
}, {
  message: "Macros must equal exactly 100%",
  path: ["macroSplit"]
});

type GenerateForm = z.infer<typeof generateSchema>;

export default function GeneratePlan() {
  const [, setLocation] = useLocation();
  const createPlan = useCreateMealPlan();

  const [preferences, setPreferences] = useState<string[]>([]);
  const [prefInput, setPrefInput] = useState("");

  const { register, handleSubmit, formState: { errors, isValid }, watch, setValue } = useForm<GenerateForm>({
    resolver: zodResolver(generateSchema),
    defaultValues: {
      budgetLimit: 50,
      tdeeTarget: 2200,
      macroSplit: { P: 30, C: 40, F: 30 }
    },
    mode: "onChange"
  });

  const p = watch("macroSplit.P");
  const c = watch("macroSplit.C");
  const f = watch("macroSplit.F");
  const totalMacros = (p || 0) + (c || 0) + (f || 0);

  const onSubmit = async (data: GenerateForm) => {
    try {
      const result = await createPlan.mutateAsync({
        ...data,
        preferences
      });
      setLocation(`/plan/${result.id}`);
    } catch (error) {
      console.error(error);
    }
  };

  const addPreference = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && prefInput.trim()) {
      e.preventDefault();
      if (!preferences.includes(prefInput.trim().toLowerCase())) {
        setPreferences([...preferences, prefInput.trim().toLowerCase()]);
      }
      setPrefInput("");
    }
  };

  const removePreference = (pref: string) => {
    setPreferences(preferences.filter(p => p !== pref));
  };

  return (
    <Layout>
      {createPlan.isPending && <ClinicalLoader />}

      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
            <Terminal className="text-primary" />
            Parameter Configuration
          </h1>
          <p className="text-muted-foreground mt-2 font-mono text-sm">
            Input physiological and financial constraints to compute optimal dietary vectors.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Main Parameters */}
          <div className="glass-panel clinical-border rounded-xl p-6 sm:p-8 space-y-6">
            <h2 className="font-mono text-primary text-sm font-bold tracking-widest border-b border-border/50 pb-2">
              CORE METRICS
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-mono text-muted-foreground">Weekly Budget Limit ($)</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                  <input
                    type="number"
                    {...register("budgetLimit")}
                    className="w-full bg-background border border-border rounded-md py-3 pl-8 pr-4 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-mono"
                  />
                </div>
                {errors.budgetLimit && <p className="text-destructive text-xs font-mono">{errors.budgetLimit.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-mono text-muted-foreground">TDEE Target (Calories)</label>
                <div className="relative">
                  <input
                    type="number"
                    {...register("tdeeTarget")}
                    className="w-full bg-background border border-border rounded-md py-3 px-4 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-mono"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-mono">kcal/day</span>
                </div>
                {errors.tdeeTarget && <p className="text-destructive text-xs font-mono">{errors.tdeeTarget.message}</p>}
              </div>
            </div>
          </div>

          {/* Macro Split */}
          <div className="glass-panel clinical-border rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex justify-between items-end border-b border-border/50 pb-2">
              <h2 className="font-mono text-primary text-sm font-bold tracking-widest">
                MACRONUTRIENT DISTRIBUTION
              </h2>
              <span className={`font-mono text-xs ${totalMacros === 100 ? 'text-green-500' : 'text-destructive'}`}>
                TOTAL: {totalMacros}%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono text-primary/80">Protein %</label>
                <input
                  type="number"
                  {...register("macroSplit.P")}
                  className="w-full bg-background border border-border rounded-md py-2 px-3 text-center text-foreground focus:border-primary focus:outline-none font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-blue-400/80">Carbs %</label>
                <input
                  type="number"
                  {...register("macroSplit.C")}
                  className="w-full bg-background border border-border rounded-md py-2 px-3 text-center text-foreground focus:border-blue-400 focus:outline-none font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-mono text-indigo-400/80">Fat %</label>
                <input
                  type="number"
                  {...register("macroSplit.F")}
                  className="w-full bg-background border border-border rounded-md py-2 px-3 text-center text-foreground focus:border-indigo-400 focus:outline-none font-mono"
                />
              </div>
            </div>
            {errors.macroSplit && (
              <div className="flex items-center gap-2 text-destructive text-sm font-mono mt-2 bg-destructive/10 p-3 rounded">
                <AlertCircle size={16} />
                <p>{errors.macroSplit.message}</p>
              </div>
            )}
          </div>

          {/* Preferences */}
          <div className="glass-panel clinical-border rounded-xl p-6 sm:p-8 space-y-6">
            <h2 className="font-mono text-primary text-sm font-bold tracking-widest border-b border-border/50 pb-2">
              DIETARY CONSTRAINTS
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                value={prefInput}
                onChange={(e) => setPrefInput(e.target.value)}
                onKeyDown={addPreference}
                placeholder="Type restriction (e.g. 'vegan', 'no nuts') and press Enter"
                className="w-full bg-background border border-border rounded-md py-3 px-4 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all font-mono placeholder:text-muted-foreground/50"
              />

              <div className="flex flex-wrap gap-2">
                {preferences.length === 0 && (
                  <span className="text-xs font-mono text-muted-foreground italic">No constraints applied.</span>
                )}
                {preferences.map(pref => (
                  <div key={pref} className="flex items-center gap-1 bg-secondary border border-border px-3 py-1.5 rounded-full text-xs font-mono">
                    {pref}
                    <button
                      type="button"
                      onClick={() => removePreference(pref)}
                      className="text-muted-foreground hover:text-destructive transition-colors ml-1"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Submit */}
          {createPlan.isError && (
            <div className="p-4 rounded bg-destructive/10 border border-destructive/30 text-destructive font-mono text-sm flex items-center gap-3">
              <AlertCircle size={18} />
              {createPlan.error?.message || "An error occurred during optimization"}
            </div>
          )}

          <button
            type="submit"
            disabled={!isValid || totalMacros !== 100 || createPlan.isPending}
            className="w-full py-4 rounded-md font-mono font-bold text-sm tracking-widest transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-primary/10 border border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_hsla(var(--primary)/0.4)] disabled:hover:bg-primary/10 disabled:hover:text-primary disabled:hover:shadow-none"
          >
            {createPlan.isPending ? "OPTIMIZING..." : "EXECUTE OPTIMIZATION"}
          </button>
        </form>
      </div>
    </Layout>
  );
}
