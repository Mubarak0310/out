import { useState, useCallback } from "react";
import { Leaf, Sparkles, Info, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ImageUpload from "@/components/ImageUpload";
import ResultCard from "@/components/ResultCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { analyzeLeafImage, type DiseaseResult } from "@/lib/groq-api";
import { useToast } from "@/hooks/use-toast";

const tips = [
    "Use a well-lit photo of the leaf for best results",
    "Ensure the leaf fills most of the image frame",
    "Capture both sides if symptoms differ",
    "A clear, focused shot dramatically improves accuracy",
];

const AnalyzePage = () => {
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
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 pt-24 pb-16">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumb */}
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors font-body mb-8"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back to Home
                    </Link>

                    {/* Header */}
                    <div className="text-center space-y-4 mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                            <Sparkles className="w-3.5 h-3.5 text-primary" />
                            <span className="text-xs font-body font-semibold text-primary">AI Vision Analysis</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                            Analyze Your <span className="text-gradient-hero">Cotton Leaf</span>
                        </h1>
                        <p className="text-muted-foreground font-body max-w-md mx-auto">
                            Upload a clear photo of your cotton plant leaf. Our AI will identify any diseases and suggest treatments.
                        </p>
                    </div>

                    {/* Tips */}
                    <div className="mb-8 p-4 rounded-xl bg-primary/5 border border-primary/15">
                        <div className="flex items-center gap-2 mb-2">
                            <Info className="w-4 h-4 text-primary" />
                            <h3 className="text-sm font-body font-semibold text-foreground">Tips for Best Results</h3>
                        </div>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {tips.map((tip, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground font-body">
                                    <Leaf className="w-3 h-3 text-primary mt-0.5 shrink-0" />
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Upload Area */}
                    <div className="space-y-8">
                        <ImageUpload
                            onImageSelected={handleImageSelected}
                            isAnalyzing={isAnalyzing}
                            preview={preview}
                            onClear={handleClear}
                        />

                        {/* Result */}
                        {result && (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <ResultCard result={result} />
                            </div>
                        )}
                    </div>

                    {/* How it works mini */}
                    {!preview && !result && (
                        <div className="mt-16 text-center space-y-6">
                            <h3 className="text-lg font-display font-bold text-foreground">How It Works</h3>
                            <div className="grid grid-cols-3 gap-4">
                                {[
                                    { step: "1", title: "Upload", desc: "Select or drag a leaf image" },
                                    { step: "2", title: "Analyze", desc: "AI scans for diseases" },
                                    { step: "3", title: "Results", desc: "Get diagnosis & treatment" },
                                ].map((s) => (
                                    <div key={s.step} className="space-y-2">
                                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary font-display font-bold text-sm">
                                            {s.step}
                                        </div>
                                        <p className="text-sm font-body font-semibold text-foreground">{s.title}</p>
                                        <p className="text-xs text-muted-foreground font-body">{s.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default AnalyzePage;
