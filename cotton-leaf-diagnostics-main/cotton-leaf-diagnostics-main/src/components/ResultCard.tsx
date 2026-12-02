import type { DiseaseResult } from "@/lib/groq-api";
import { CheckCircle, AlertTriangle, Leaf, Pill, Eye } from "lucide-react";

interface ResultCardProps {
  result: DiseaseResult;
}

const ResultCard = ({ result }: ResultCardProps) => {
  const isHealthy = result.isHealthy;

  return (
    <div
      className={`rounded-xl border-2 p-6 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 ${
        isHealthy
          ? "border-success/40 bg-success/5"
          : "border-destructive/40 bg-destructive/5"
      }`}
    >
      {/* Status header */}
      <div className="flex items-center gap-3 mb-4">
        {isHealthy ? (
          <div className="p-2 rounded-full bg-success/15">
            <CheckCircle className="w-7 h-7 text-success" />
          </div>
        ) : (
          <div className="p-2 rounded-full bg-destructive/15">
            <AlertTriangle className="w-7 h-7 text-destructive" />
          </div>
        )}
        <div>
          <h3 className="text-xl font-display font-bold text-foreground">
            {result.diseaseName}
          </h3>
          <span
            className={`text-xs font-body font-semibold px-2 py-0.5 rounded-full ${
              result.confidence === "High"
                ? "bg-primary/15 text-primary"
                : result.confidence === "Medium"
                ? "bg-accent/20 text-accent-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {result.confidence} Confidence
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-muted-foreground font-body text-sm mb-5 leading-relaxed">
        {result.description}
      </p>

      {/* Symptoms */}
      {result.symptoms.length > 0 && (
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-4 h-4 text-primary" />
            <h4 className="font-body font-semibold text-sm text-foreground">Observed Symptoms</h4>
          </div>
          <ul className="space-y-1.5">
            {result.symptoms.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                <Leaf className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Treatment */}
      {result.treatment.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Pill className="w-4 h-4 text-primary" />
            <h4 className="font-body font-semibold text-sm text-foreground">
              {isHealthy ? "Care Tips" : "Recommended Treatment"}
            </h4>
          </div>
          <ul className="space-y-1.5">
            {result.treatment.map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                <span className="text-accent font-bold mt-0">•</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ResultCard;
