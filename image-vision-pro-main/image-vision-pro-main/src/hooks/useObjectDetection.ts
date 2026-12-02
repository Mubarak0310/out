import { useState, useCallback, useRef } from "react";

export interface Detection {
  class: string;
  score: number;
  bbox: [number, number, number, number]; // [x, y, width, height]
}

type ModelStatus = "idle" | "loading" | "ready" | "detecting" | "error";

export function useObjectDetection() {
  const [status, setStatus] = useState<ModelStatus>("idle");
  const [detections, setDetections] = useState<Detection[]>([]);
  const [latency, setLatency] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const modelRef = useRef<any>(null);

  const loadModel = useCallback(async () => {
    if (modelRef.current) return modelRef.current;
    setStatus("loading");
    setError(null);
    try {
      const tf = await import("@tensorflow/tfjs");
      await tf.ready();
      const cocoSsd = await import("@tensorflow-models/coco-ssd");
      const model = await cocoSsd.load();
      modelRef.current = model;
      setStatus("ready");
      return model;
    } catch (e: any) {
      setError(e.message || "Failed to load model");
      setStatus("error");
      return null;
    }
  }, []);

  const detect = useCallback(
    async (imageElement: HTMLImageElement) => {
      setDetections([]);
      setLatency(null);
      let model = modelRef.current;
      if (!model) {
        model = await loadModel();
      }
      if (!model) return;

      setStatus("detecting");
      const start = performance.now();
      try {
        const results = await model.detect(imageElement);
        const end = performance.now();
        setLatency(Math.round(end - start));
        setDetections(
          results.map((r: any) => ({
            class: r.class,
            score: r.score,
            bbox: r.bbox as [number, number, number, number],
          }))
        );
        setStatus("ready");
      } catch (e: any) {
        setError(e.message || "Inference failed");
        setStatus("error");
      }
    },
    [loadModel]
  );

  const reset = useCallback(() => {
    setDetections([]);
    setLatency(null);
    setError(null);
    setStatus(modelRef.current ? "ready" : "idle");
  }, []);

  return { status, detections, latency, error, detect, reset, loadModel };
}
