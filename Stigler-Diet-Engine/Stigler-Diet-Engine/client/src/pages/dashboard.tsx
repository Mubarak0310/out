import { Layout } from "@/components/layout";
import { useMealPlans } from "@/hooks/use-meal-plans";
import { Link } from "wouter";
import { Activity, Calendar, DollarSign, Flame, Plus, ArrowRight, Database } from "lucide-react";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: plans, isLoading } = useMealPlans();

  return (
    <Layout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Database Records</h1>
          <p className="text-muted-foreground mt-1 font-mono text-sm">Archived nutritional optimization models.</p>
        </div>
        <Link
          href="/generate"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 hover:box-glow transition-all font-mono text-sm font-semibold tracking-wide"
        >
          <Plus size={16} />
          NEW OPTIMIZATION
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 glass-panel rounded-lg animate-pulse" />
          ))}
        </div>
      ) : plans?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center glass-panel rounded-xl border-dashed">
          <Database size={48} className="text-muted-foreground mb-4 opacity-50" />
          <h3 className="text-lg font-bold mb-2">No records found</h3>
          <p className="text-muted-foreground text-sm max-w-md">
            The optimization database is currently empty. Initialize a new model to generate your first mathematically optimized diet plan.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans?.map((plan) => (
            <Link key={plan.id} href={`/plan/${plan.id}`}>
              <div className="glass-panel clinical-border rounded-xl p-6 h-full flex flex-col cursor-pointer group hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Activity size={16} className="text-primary" />
                    <span className="font-mono text-xs font-bold tracking-wider text-primary">ID: {plan.id.toString().padStart(4, '0')}</span>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">
                    {format(new Date(plan.createdAt), 'MMM dd, yyyy')}
                  </span>
                </div>

                <div className="space-y-4 flex-1">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-background/50 rounded p-3 border border-border">
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-mono mb-1">
                        <DollarSign size={12} /> Limit
                      </div>
                      <div className="font-mono font-bold text-lg">${plan.budgetLimit}</div>
                    </div>
                    <div className="bg-background/50 rounded p-3 border border-border">
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-mono mb-1">
                        <Flame size={12} /> TDEE
                      </div>
                      <div className="font-mono font-bold text-lg">{plan.tdeeTarget}</div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1.5">
                      <span className="text-muted-foreground">Macro Split</span>
                      <span>P:{plan.macroSplit.P}% C:{plan.macroSplit.C}% F:{plan.macroSplit.F}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-border rounded-full overflow-hidden flex">
                      <div className="bg-primary/80 h-full" style={{ width: `${plan.macroSplit.P}%` }} />
                      <div className="bg-blue-400/80 h-full" style={{ width: `${plan.macroSplit.C}%` }} />
                      <div className="bg-indigo-400/80 h-full" style={{ width: `${plan.macroSplit.F}%` }} />
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between text-sm font-mono text-muted-foreground group-hover:text-primary transition-colors">
                  <span>View Details</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
}
