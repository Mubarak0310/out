import { useState, useCallback } from "react";
import { Leaf } from "lucide-react";
import ImageUpload from "@/components/ImageUpload";
import ResultCard from "@/components/ResultCard";
import DiseaseGallery from "@/components/DiseaseGallery";
import { analyzeLeafImage, type DiseaseResult } from "@/lib/groq-api";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseaseResult | null>(null);
  const { toast } = useToast();

  const handleImageSelected = useCallback(
    async (base64: string) => {
      setPreview(base64);
      setResult(null);
      setIsAnalyzing(true);

      try {
        const analysis = await analyzeLeafImage(base64);
        setResult(analysis);
      } catch (err: any) {
        console.error(err);
        toast({
          title: "Analysis failed",
          description: err.message || "Could not analyze the image. Try again.",
          variant: "destructive",
        });
      } finally {
        setIsAnalyzing(false);
      }
    },
    [toast]
  );

  const handleClear = useCallback(() => {
    setPreview(null);
    setResult(null);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Leaf className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-sm font-display font-bold text-foreground leading-tight">
              Hybrid Machine Learning Model for Accurate Cotton Disease Identification
            </h1>
            <p className="text-xs text-muted-foreground font-body">
              AI-powered cotton leaf disease detection
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-8">
        {/* Hero text */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
            Detect Cotton Leaf <span className="text-gradient-hero">Diseases</span> Instantly
          </h2>
          <p className="text-muted-foreground font-body max-w-md mx-auto">
            Upload a photo of your cotton plant leaf and our AI will analyze it for diseases in seconds.
          </p>
        </div>

        {/* Upload area */}
        <ImageUpload
          onImageSelected={handleImageSelected}
          isAnalyzing={isAnalyzing}
          preview={preview}
          onClear={handleClear}
        />

        {/* Result */}
        {result && <ResultCard result={result} />}

        {/* Disease gallery */}
        <DiseaseGallery />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 mt-12">
        <p className="text-center text-xs text-muted-foreground font-body">
          Hybrid Machine Learning Model for Accurate Cotton Disease Identification — Results are for guidance only — consult an agronomist for treatment decisions.
        </p>
      </footer>
    </div>
  );
};

export default Index;
