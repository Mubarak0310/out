import { useState, useCallback, useEffect, useRef } from "react";
import { TopNav } from "@/components/TopNav";
import { Dropzone } from "@/components/Dropzone";
import { CanvasOverlay } from "@/components/CanvasOverlay";
import { DetectionSidebar } from "@/components/DetectionSidebar";
import { LandingPage } from "@/components/LandingPage";
import { useObjectDetection } from "@/hooks/useObjectDetection";
import { RotateCcw, ArrowLeft, Terminal, Shield, Cpu, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const Index = () => {
  const { status, detections, latency, error, detect, reset } = useObjectDetection();
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
  const [threshold, setThreshold] = useState(30);
  const [view, setView] = useState<"landing" | "app">("landing");
  const [logs, setLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const addLog = useCallback((msg: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setLogs(prev => [...prev.slice(-49), `[${timestamp}] ${msg}`]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  useEffect(() => {
    if (status === "loading") addLog("INITIALIZING_ML_ENGINE: COCO-SSD-v2");
    if (status === "ready") addLog("SYSTEM_READY: Awaiting frame buffer");
    if (status === "detecting") addLog("INFERENCE_START: Analyzing pixel data...");
    if (status === "error") addLog(`CRITICAL_ERROR: ${error}`);
  }, [status, error, addLog]);

  useEffect(() => {
    if (detections.length > 0 && status === "ready") {
      addLog(`INFERENCE_COMPLETE: ${detections.length} objects localized`);
    }
  }, [detections, status, addLog]);

  const handleFile = useCallback(
    (file: File) => {
      const url = URL.createObjectURL(file);
      setImageSrc(url);
      setHighlightIndex(null);
      addLog(`IO_STREAM_OPEN: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
    },
    [addLog]
  );

  const handleImageLoad = useCallback(
    (img: HTMLImageElement) => {
      detect(img);
    },
    [detect]
  );

  const handleReset = useCallback(() => {
    setImageSrc(null);
    setHighlightIndex(null);
    reset();
    addLog("SYSTEM_RESET: Buffer cleared");
  }, [reset, addLog]);

  const toggleView = () => setView(view === "landing" ? "app" : "landing");

  return (
    <AnimatePresence mode="wait">
      {view === "landing" ? (
        <motion.div
          key="landing"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <LandingPage onStart={toggleView} />
        </motion.div>
      ) : (
        <motion.div
          key="app"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col h-screen bg-background overflow-hidden"
        >
          <TopNav status={status} detectionCount={detections.length} latency={latency} />

          {error && (
            <div className="px-6 py-2 bg-destructive/10 border-b border-destructive/30">
              <span className="font-mono-data text-[11px] text-destructive tracking-widest uppercase">ERROR: {error}</span>
            </div>
          )}

          <div className="flex flex-1 flex-col lg:flex-row overflow-hidden relative">
            {/* Ambient background decoration */}
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.1),transparent_70%)]" />

            {/* Main content area */}
            <div className="flex-1 flex flex-col overflow-hidden relative z-10">
              <div className="px-8 py-4 flex items-center justify-between border-b border-white/5 bg-background/50 backdrop-blur-sm">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={toggleView}
                  className="text-muted-foreground hover:text-primary transition-all rounded-full border border-transparent hover:border-primary/20"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Return to Interface
                </Button>

                <div className="flex gap-4">
                  <div className="flex items-center gap-2 px-3 py-1 bg-secondary/50 rounded-full border border-border">
                    <Shield className="h-3 w-3 text-primary" />
                    <span className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground">Encrypted Pipeline</span>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-secondary/50 rounded-full border border-border">
                    <Cpu className="h-3 w-3 text-accent" />
                    <span className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground">Neural Engine Active</span>
                  </div>
                </div>
              </div>

              <main className="flex-1 overflow-auto flex items-center justify-center p-8 relative">
                {!imageSrc ? (
                  <div className="w-full max-w-2xl">
                    <Dropzone onFile={handleFile} />
                  </div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative glass-card p-3 rounded-2xl border border-white/10 shadow-[0_0_50px_-12px_hsl(var(--primary)/0.2)] bg-card/30 backdrop-blur-xl"
                  >
                    <CanvasOverlay
                      imageSrc={imageSrc}
                      detections={detections.filter((d) => d.score * 100 >= threshold)}
                      isProcessing={status === "loading" || status === "detecting"}
                      onImageLoad={handleImageLoad}
                      highlightIndex={highlightIndex}
                    />
                    
                    <div className="absolute top-6 right-6 flex gap-2">
                       <button
                        onClick={handleReset}
                        className="p-2.5 rounded-xl bg-card/80 backdrop-blur-md border border-border
                          hover:border-primary/50 hover:bg-card transition-all duration-200 active:scale-95 group shadow-lg"
                        title="Flush Buffer"
                      >
                        <RotateCcw className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </button>
                    </div>

                    {/* Image metadata overlay (corner stickers) */}
                    <div className="absolute -bottom-3 -right-3 px-3 py-1 bg-primary text-white text-[9px] font-mono tracking-widest rounded-md shadow-xl rotate-1">
                      LOCAL_INFERENCE_SECURE
                    </div>
                  </motion.div>
                )}
              </main>

              {/* Console Log Panel */}
              <div className="h-32 border-t border-white/5 bg-black/20 backdrop-blur-sm p-4 relative">
                <div className="absolute top-2 right-4 flex items-center gap-2 opacity-30 select-none">
                  <Activity className="h-3 w-3 text-primary animate-pulse" />
                  <span className="text-[9px] font-mono tracking-[0.3em] font-bold">INTERNAL_DATA_STREAM</span>
                </div>
                <div className="flex h-full gap-4">
                  <div className="flex flex-col opacity-60">
                    <Terminal className="h-4 w-4 text-primary mb-2" />
                    <div className="w-px h-full bg-gradient-to-b from-primary/50 to-transparent self-center" />
                  </div>
                  <div 
                    ref={scrollRef}
                    className="flex-1 font-mono-data text-[10px] text-muted-foreground overflow-y-auto space-y-0.5 scrollbar-thin scrollbar-thumb-white/5 pr-2"
                  >
                    {logs.map((log, i) => (
                      <div key={i} className="flex gap-4 group">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-primary font-bold">›</span>
                        <span className={log.includes('CRITICAL') ? 'text-destructive font-bold' : log.includes('COMPLETE') ? 'text-accent' : ''}>{log}</span>
                      </div>
                    ))}
                    {logs.length === 0 && <span className="italic opacity-30 tracking-widest text-[9px]">AWAITING_SYSTEM_EVENT_TRIGGER...</span>}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar with distinct Pro appearance */}
            <div className="w-full lg:w-80 flex flex-col border-l border-white/5 bg-card/20 backdrop-blur-md relative z-20">
              <DetectionSidebar
                detections={detections}
                status={status}
                onHover={setHighlightIndex}
                highlightIndex={highlightIndex}
                threshold={threshold}
                onThresholdChange={setThreshold}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Index;
