import { Eye, Activity, Box, ShieldCheck } from "lucide-react";

interface TopNavProps {
  status: string;
  detectionCount: number;
  latency: number | null;
}

const statusLabels: Record<string, string> = {
  idle: "AWAITING_INPUT",
  loading: "INITIALIZING_ENGINE…",
  ready: "SYSTEM_READY",
  detecting: "ANALYZING_FRAME…",
  error: "INFERENCE_FAILED",
};

export function TopNav({ status, detectionCount, latency }: TopNavProps) {
  return (
    <header className="h-16 flex items-center justify-between px-8 border-b border-white/5 bg-card/40 backdrop-blur-xl z-50">
      <div className="flex items-center gap-4">
        <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
          <Eye className="h-5 w-5 text-primary iris-glow" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight leading-none mb-1">IRIS VISION PRO</span>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground">v1.0.4</span>
            <div className="h-1 w-1 rounded-full bg-border" />
            <span className="text-[10px] uppercase tracking-widest text-primary flex items-center gap-1">
              <ShieldCheck className="h-2.5 w-2.5" />
              Secure Local
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="hidden sm:flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Status</span>
            <div className="flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status === "error"
                    ? "bg-destructive shadow-[0_0_8px_hsl(var(--destructive))]"
                    : status === "detecting" || status === "loading"
                    ? "bg-accent animate-pulse shadow-[0_0_8px_hsl(var(--accent))]"
                    : "bg-primary shadow-[0_0_8px_hsl(var(--primary))]"
                }`}
              />
              <span className="font-mono-data text-[11px] font-medium text-foreground">
                {statusLabels[status] ?? status}
              </span>
            </div>
          </div>

          <div className="h-8 w-[1px] bg-white/5" />

          <div className="flex flex-col items-end">
            <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Latency</span>
            <div className="flex items-center gap-2">
              <Activity className="h-3 w-3 text-muted-foreground" />
              <span className="font-mono-data text-[11px] font-medium text-foreground">
                {latency !== null ? `${latency}ms` : "---"}
              </span>
            </div>
          </div>

           <div className="flex flex-col items-end">
            <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Objects</span>
            <div className="flex items-center gap-2">
              <Box className="h-3 w-3 text-primary" />
              <span className="font-mono-data text-[11px] font-medium text-primary">
                {detectionCount}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
