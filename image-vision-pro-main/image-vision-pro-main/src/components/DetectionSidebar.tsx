import { motion } from "framer-motion";
import type { Detection } from "@/hooks/useObjectDetection";

interface DetectionSidebarProps {
  detections: Detection[];
  status: string;
  onHover: (index: number | null) => void;
  highlightIndex: number | null;
  threshold: number;
  onThresholdChange: (v: number) => void;
}

export function DetectionSidebar({
  detections,
  status,
  onHover,
  highlightIndex,
  threshold,
  onThresholdChange,
}: DetectionSidebarProps) {
  const filtered = detections.filter((d) => d.score * 100 >= threshold);
  const isLoading = status === "loading" || status === "detecting";

  return (
    <aside className="w-full lg:w-80 border-l border-border bg-card/60 backdrop-blur-sm flex flex-col shrink-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border">
        <span className="text-[11px] uppercase tracking-widest text-muted-foreground">
          Detection Feed
        </span>
      </div>

      {/* Threshold filter */}
      <div className="px-4 py-3 border-b border-border">
        <label className="text-[11px] uppercase tracking-widest text-muted-foreground block mb-2">
          Confidence Threshold: {threshold}%
        </label>
        <input
          type="range"
          min={0}
          max={100}
          value={threshold}
          onChange={(e) => onThresholdChange(Number(e.target.value))}
          className="w-full h-0.5 bg-border rounded-full appearance-none accent-primary"
        />
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
        {isLoading && (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-secondary rounded-sm w-3/4 mb-1" />
                <div className="h-1 bg-secondary rounded-sm w-1/2" />
              </div>
            ))}
          </div>
        )}

        {!isLoading && filtered.length === 0 && (
          <p className="font-mono-data text-[11px] text-muted-foreground">
            {detections.length === 0 ? "No detections yet." : "No items above threshold."}
          </p>
        )}

        {!isLoading &&
          filtered.map((det, i) => {
            const originalIndex = detections.indexOf(det);
            const pct = (det.score * 100).toFixed(1);
            const isHighlighted = highlightIndex === originalIndex;

            return (
              <motion.div
                key={`${det.class}-${i}`}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
                onMouseEnter={() => onHover(originalIndex)}
                onMouseLeave={() => onHover(null)}
                className={`group py-3 px-4 rounded-xl cursor-default transition-all duration-300 border
                  ${isHighlighted 
                    ? "bg-primary/10 border-primary/40 shadow-[0_4px_20px_-4px_hsl(var(--primary)/0.2)]" 
                    : "bg-white/5 border-transparent hover:border-white/10 hover:bg-white/10"}
                `}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex flex-col">
                    <span className="text-xs font-mono text-muted-foreground uppercase opacity-50 tracking-tighter">OBJ_REF_00{i+1}</span>
                    <span className="text-sm font-bold capitalize tracking-tight">{det.class}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-mono-data text-xs font-bold text-primary">
                      {pct}%
                    </span>
                    <span className="text-[9px] text-muted-foreground uppercase tracking-widest">Conf</span>
                  </div>
                </div>

                {/* Confidence meter */}
                <div className="space-y-1">
                  <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary rounded-full shadow-[0_0_8px_hsl(var(--primary))]"
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: i * 0.05 + 0.2 }}
                    />
                  </div>
                  <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] font-mono text-muted-foreground">ID_TAG: {det.class.toUpperCase()}</span>
                    <span className="text-[9px] font-mono text-muted-foreground">FL_0{i+1}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border">
        <span className="font-mono-data text-[10px] text-muted-foreground">
          {filtered.length} / {detections.length} items displayed
        </span>
      </div>
    </aside>
  );
}
