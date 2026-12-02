import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Detection } from "@/hooks/useObjectDetection";

interface CanvasOverlayProps {
  imageSrc: string;
  detections: Detection[];
  isProcessing: boolean;
  onImageLoad: (img: HTMLImageElement) => void;
  highlightIndex: number | null;
}

const COLORS = [
  "hsl(270 70% 60%)",
  "hsl(280 80% 70%)",
  "hsl(250 60% 55%)",
  "hsl(300 65% 60%)",
  "hsl(260 75% 65%)",
];

export function CanvasOverlay({
  imageSrc,
  detections,
  isProcessing,
  onImageLoad,
  highlightIndex,
}: CanvasOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [dims, setDims] = useState({ w: 0, h: 0, scaleX: 1, scaleY: 1 });

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    const update = () => {
      const rect = img.getBoundingClientRect();
      setDims({
        w: rect.width,
        h: rect.height,
        scaleX: rect.width / img.naturalWidth,
        scaleY: rect.height / img.naturalHeight,
      });
    };
    img.addEventListener("load", update);
    window.addEventListener("resize", update);
    if (img.complete) update();
    return () => {
      img.removeEventListener("load", update);
      window.removeEventListener("resize", update);
    };
  }, [imageSrc]);

  return (
    <div ref={containerRef} className="relative inline-block max-w-full max-h-[calc(100vh-8rem)]">
      <img
        ref={imgRef}
        src={imageSrc}
        alt="Uploaded for analysis"
        className="max-w-full max-h-[calc(100vh-8rem)] object-contain rounded-md"
        onLoad={(e) => onImageLoad(e.currentTarget)}
        crossOrigin="anonymous"
      />

      {/* Scanline overlay while processing */}
      {isProcessing && (
        <div className="absolute inset-0 scanline pointer-events-none rounded-md" />
      )}

      {/* Bounding boxes */}
      <svg
        className="absolute top-0 left-0 pointer-events-none"
        width={dims.w}
        height={dims.h}
        viewBox={`0 0 ${dims.w} ${dims.h}`}
      >
        {detections.map((det, i) => {
          const [x, y, w, h] = det.bbox;
          const sx = x * dims.scaleX;
          const sy = y * dims.scaleY;
          const sw = w * dims.scaleX;
          const sh = h * dims.scaleY;
          const color = COLORS[i % COLORS.length];
          const isHighlighted = highlightIndex === i;
          const tickLen = Math.min(sw, sh, 16);

          return (
            <g key={i}>
              {/* Main rect */}
              <motion.rect
                x={sx}
                y={sy}
                width={sw}
                height={sh}
                fill="none"
                stroke={color}
                strokeWidth={isHighlighted ? 2.5 : 1}
                opacity={isHighlighted ? 1 : 0.6}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: isHighlighted ? 1 : 0.6 }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                style={isHighlighted ? { filter: `drop-shadow(0 0 12px ${color})` } : undefined}
                className="transition-all duration-300"
              />

              {/* Animated fill on highlight */}
              {isHighlighted && (
                <motion.rect
                  x={sx}
                  y={sy}
                  width={sw}
                  height={sh}
                  fill={color}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.05 }}
                  exit={{ opacity: 0 }}
                />
              )}

              {/* Technical corner crosshairs */}
              {[
                `M${sx},${sy + 12} L${sx},${sy} L${sx + 12},${sy}`, // TL
                `M${sx + sw - 12},${sy} L${sx + sw},${sy} L${sx + sw},${sy + 12}`, // TR
                `M${sx + sw},${sy + sh - 12} L${sx + sw},${sy + sh} L${sx + sw - 12},${sy + sh}`, // BR
                `M${sx + 12},${sy + sh} L${sx},${sy + sh} L${sx},${sy + sh - 12}`, // BL
              ].map((d, ci) => (
                <motion.path
                  key={ci}
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={2}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.4, delay: 0.2 + ci * 0.05 }}
                />
              ))}

              {/* Coordinate markings */}
              {isHighlighted && (
                <g>
                  <text x={sx + 4} y={sy + 12} fill={color} className="font-mono-data text-[8px] font-bold">
                    X:{Math.round(x)} Y:{Math.round(y)}
                  </text>
                  <text x={sx + sw - 45} y={sy + sh - 4} fill={color} className="font-mono-data text-[8px] font-bold">
                    W:{Math.round(w)} H:{Math.round(h)}
                  </text>
                </g>
              )}

              {/* Label tab */}
              <motion.foreignObject
                x={sx}
                y={sy - 24}
                width={160}
                height={24}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center">
                  <div
                    className="flex items-center gap-1.5 px-2 py-0.5 rounded-t-md font-mono-data text-[10px] font-bold tracking-tighter shadow-lg"
                    style={{ backgroundColor: color, color: "#fff" }}
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                    <span className="uppercase">{det.class}</span>
                    <span className="opacity-70 text-[8px] bg-black/20 px-1 rounded">{(det.score * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </motion.foreignObject>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
