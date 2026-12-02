import { useState } from "react";
import { useRoute } from "wouter";
import { Layout } from "@/components/layout";
import { useMealPlan } from "@/hooks/use-meal-plans";
import { DollarSign, Flame, PieChart as PieChartIcon, Activity, ShoppingCart, CalendarDays } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";

export default function PlanView() {
  const [, params] = useRoute("/plan/:id");
  const id = params?.id ? parseInt(params.id) : 0;

  const { data: plan, isLoading, error } = useMealPlan(id);
  const [activeTab, setActiveTab] = useState<'schedule' | 'groceries' | 'metrics'>('schedule');

  if (isLoading) {
    return (
      <Layout>
        <div className="animate-pulse space-y-8">
          <div className="h-32 glass-panel rounded-xl" />
          <div className="h-[500px] glass-panel rounded-xl" />
        </div>
      </Layout>
    );
  }

  if (error || !plan) {
    return (
      <Layout>
        <div className="p-8 glass-panel border-destructive/50 text-destructive font-mono rounded-xl text-center">
          <h2 className="text-xl font-bold mb-2">Data Retrieval Failed</h2>
          <p>Could not locate optimization record #{id}</p>
        </div>
      </Layout>
    );
  }

  const macroData = [
    { name: 'Protein', value: plan.macroSplit.P, color: 'hsl(var(--primary))' },
    { name: 'Carbs', value: plan.macroSplit.C, color: '#60a5fa' },
    { name: 'Fat', value: plan.macroSplit.F, color: '#818cf8' },
  ];

  return (
    <Layout>
      {/* Header Summary */}
      <div className="glass-panel clinical-border rounded-xl p-6 mb-8 flex flex-col lg:flex-row gap-8 justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-32 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Activity className="text-primary" size={20} />
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Optimization #{plan.id.toString().padStart(4, '0')}</h1>
          </div>
          <div className="flex gap-2 font-mono text-xs text-muted-foreground">
            {plan.preferences.length > 0
              ? plan.preferences.map(p => <span key={p} className="px-2 py-0.5 rounded bg-secondary border border-border uppercase">{p}</span>)
              : <span>STANDARD ALGORITHM</span>
            }
          </div>
        </div>

        <div className="flex flex-wrap gap-6 items-center">
          <div className="text-center">
            <div className="text-xs font-mono text-muted-foreground flex items-center justify-center gap-1 mb-1"><DollarSign size={12} /> Budget</div>
            <div className="text-xl font-mono font-bold text-foreground">${plan.budgetLimit}</div>
          </div>
          <div className="w-px h-8 bg-border hidden sm:block" />
          <div className="text-center">
            <div className="text-xs font-mono text-muted-foreground flex items-center justify-center gap-1 mb-1"><Flame size={12} /> TDEE</div>
            <div className="text-xl font-mono font-bold text-foreground">{plan.tdeeTarget}</div>
          </div>
          <div className="w-px h-8 bg-border hidden sm:block" />
          <div className="flex items-center gap-4">
            <div className="h-16 w-16">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={macroData} innerRadius={20} outerRadius={30} paddingAngle={2} dataKey="value" stroke="none">
                    {macroData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="text-xs font-mono space-y-1">
              <div className="text-primary">P: {plan.macroSplit.P}%</div>
              <div className="text-blue-400">C: {plan.macroSplit.C}%</div>
              <div className="text-indigo-400">F: {plan.macroSplit.F}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border font-mono text-sm mb-6">
        <button
          onClick={() => setActiveTab('schedule')}
          className={`px-6 py-3 flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'schedule' ? 'border-primary text-primary text-glow' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
        >
          <CalendarDays size={16} /> 7-Day Protocol
        </button>
        <button
          onClick={() => setActiveTab('groceries')}
          className={`px-6 py-3 flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'groceries' ? 'border-primary text-primary text-glow' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
        >
          <ShoppingCart size={16} /> Procurement List
        </button>
        <button
          onClick={() => setActiveTab('metrics')}
          className={`px-6 py-3 flex items-center gap-2 border-b-2 transition-colors ${activeTab === 'metrics' ? 'border-primary text-primary text-glow' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
        >
          <PieChartIcon size={16} /> Efficiency Metrics
        </button>
      </div>

      {/* Content Area */}
      <div className="min-h-[500px]">

        {/* SCHEDULE TAB */}
        {activeTab === 'schedule' && (
          <div className="space-y-6">
            {plan.dailyPlans.map((day, idx) => (
              <div key={idx} className="glass-panel clinical-border rounded-xl overflow-hidden">
                <div className="bg-secondary/50 px-6 py-4 border-b border-border flex justify-between items-center">
                  <h3 className="font-bold tracking-tight text-lg">Day {day.day}</h3>
                  <div className="flex gap-4 font-mono text-xs">
                    <span className="text-primary font-bold">{day.total_calories || day.totalCalories || 0} kcal</span>
                    <span className="text-muted-foreground">${(day.total_cost || day.totalCost || 0).toFixed(2)}</span>
                  </div>
                </div>
                <div className="p-6 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                  {(day.meals || []).map((meal, mIdx) => {
                    const mealCost = meal.cost || meal.estimatedCost || 0;
                    return (
                      <div key={mIdx} className="border border-border/50 rounded-lg p-4 bg-background/50 hover:border-primary/30 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-semibold text-foreground truncate pr-2">{meal.name}</h4>
                          <span className="text-xs font-mono text-muted-foreground bg-secondary px-2 py-1 rounded">
                            ${mealCost.toFixed(2)}
                          </span>
                        </div>

                        <div className="text-xs font-mono text-muted-foreground mb-3 space-x-2">
                          <span className="text-foreground">{meal.calories || 0} kcal</span>
                          <span>|</span>
                          <span className="text-primary">P:{meal.macros?.P || 0}g</span>
                          <span className="text-blue-400">C:{meal.macros?.C || 0}g</span>
                          <span className="text-indigo-400">F:{meal.macros?.F || 0}g</span>
                        </div>

                        <div className="space-y-1">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">Components</div>
                          <ul className="text-sm space-y-1 text-muted-foreground/80">
                            {(meal.ingredients || meal.items || []).map((ing, iIdx) => (
                              <li key={iIdx} className="flex items-center gap-2">
                                <div className="w-1 h-1 rounded-full bg-primary/50" />
                                {ing}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GROCERIES TAB */}
        {activeTab === 'groceries' && (
          <div className="glass-panel clinical-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary/50 font-mono text-xs uppercase text-muted-foreground border-b border-border">
                  <tr>
                    <th className="px-6 py-4 font-semibold tracking-wider">Item</th>
                    <th className="px-6 py-4 font-semibold tracking-wider">Required Quantity</th>
                    <th className="px-6 py-4 font-semibold tracking-wider text-right">Est. Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  {(plan.groceryList || []).map((item, idx) => {
                    const price = item.estimatedPrice ?? item.estimated_price ?? 0;
                    return (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-4 font-medium text-foreground">{item.item}</td>
                        <td className="px-6 py-4 font-mono text-muted-foreground">{item.quantity}</td>
                        <td className="px-6 py-4 font-mono text-primary text-right">${price.toFixed(2)}</td>
                      </tr>
                    )
                  })}
                  <tr className="bg-primary/5 font-mono">
                    <td colSpan={2} className="px-6 py-4 font-bold text-right text-foreground">TOTAL PROJECTED COST</td>
                    <td className="px-6 py-4 font-bold text-primary text-glow text-right text-lg">
                      ${plan.groceryList.reduce((acc, curr) => acc + (curr.estimatedPrice ?? curr.estimated_price ?? 0), 0).toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* METRICS TAB */}
        {activeTab === 'metrics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass-panel clinical-border rounded-xl p-6 h-96 flex flex-col">
                <h3 className="font-mono text-sm tracking-widest text-primary mb-6">COST EFFICIENCY RATIOS (kcal/$)</h3>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={(plan.efficiencyMetrics.keyChoices || []).map(m => typeof m === 'string' ? { food: m, ratio: 0 } : m)} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} />
                      <XAxis type="number" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis
                        width={90}
                        type="category"
                        dataKey="food"
                        stroke="#ffffff80"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => value.length > 15 ? `${value.substring(0, 15)}...` : value}
                      />
                      <Tooltip
                        contentStyle={{ backgroundColor: 'rgba(20,20,25,0.9)', border: '1px solid var(--border)', borderRadius: '8px' }}
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                      />
                      <Bar dataKey="ratio" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-mono text-sm tracking-widest text-primary px-2">ANALYTICAL REASONING</h3>
                {(plan.efficiencyMetrics?.keyChoices || []).map((metric, idx) => {
                  const isString = typeof metric === 'string';
                  const food = isString ? metric : (metric as any).food;
                  const ratio = isString ? 'N/A' : (metric as any).ratio;
                  const reason = isString ? 'No details available for legacy data.' : (metric as any).reason;

                  return (
                    <div key={idx} className="glass-panel clinical-border rounded-xl p-5 hover:border-primary/40 transition-colors group">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-bold text-foreground text-lg group-hover:text-primary transition-colors">{food}</h4>
                        <span className="font-mono text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20">
                          Ratio: {ratio}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{reason}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

      </div>
    </Layout>
  );
}
