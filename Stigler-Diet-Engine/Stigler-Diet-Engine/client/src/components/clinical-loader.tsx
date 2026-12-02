import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Server, Activity, CheckCircle2 } from "lucide-react";

const STEPS = [
  { icon: Server, text: "Initializing optimization engine..." },
  { icon: Activity, text: "Computing macronutrient floor constraints..." },
  { icon: Cpu, text: "Evaluating real-time price-to-nutrient ratios..." },
  { icon: Database, text: "Synthesizing 7-day algorithmic schedule..." },
];

function Database(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" {...props}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>;
}

export function ClinicalLoader() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Advance steps to simulate progress over ~15 seconds
    const interval = setInterval(() => {
      setCurrentStep((prev) => Math.min(prev + 1, STEPS.length - 1));
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
      <div className="glass-panel w-full max-w-lg p-8 rounded-xl border border-primary/20 box-glow relative overflow-hidden">
        {/* Scanning line effect */}
        <motion.div 
          className="absolute inset-0 w-full h-[2px] bg-primary/50 shadow-[0_0_10px_rgba(0,255,255,0.8)]"
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />

        <div className="flex flex-col items-center text-center space-y-6 relative z-10">
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 rounded-full border-2 border-dashed border-primary/40 flex items-center justify-center"
            >
              <div className="w-16 h-16 rounded-full border border-primary/20 flex items-center justify-center">
                <Cpu className="text-primary w-8 h-8" />
              </div>
            </motion.div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-xl font-mono text-primary text-glow font-bold tracking-widest">
              PROCESSING TENSOR
            </h2>
            <p className="text-sm text-muted-foreground font-mono">
              Solving Stigler Diet Constraints
            </p>
          </div>

          <div className="w-full space-y-3 pt-6 border-t border-border/50 text-left font-mono text-xs sm:text-sm">
            {STEPS.map((step, idx) => {
              const isActive = idx === currentStep;
              const isPast = idx < currentStep;
              const Icon = isPast ? CheckCircle2 : step.icon;

              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: isActive || isPast ? 1 : 0.3, x: 0 }}
                  className={`flex items-center gap-3 ${
                    isActive ? "text-primary text-glow" : isPast ? "text-muted-foreground" : "text-border"
                  }`}
                >
                  <Icon size={16} className={isPast ? "text-green-500" : ""} />
                  <span>
                    {isPast ? "[ OK ]" : isActive ? "[ .. ]" : "[ -- ]"} {step.text}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
