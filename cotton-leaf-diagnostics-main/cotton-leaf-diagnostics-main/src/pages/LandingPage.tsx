import { Link } from "react-router-dom";
import {
    Leaf,
    Upload,
    Zap,
    Shield,
    BarChart3,
    ArrowRight,
    Microscope,
    Bug,
    Sprout,
    Sun,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── stats ─── */
const stats = [
    { value: "7+", label: "Diseases Detected" },
    { value: "95%", label: "AI Accuracy" },
    { value: "< 5s", label: "Analysis Time" },
    { value: "Free", label: "To Use" },
];

/* ─── features ─── */
const features = [
    {
        icon: Upload,
        title: "Upload & Scan",
        desc: "Simply drag & drop or click to upload a photo of your cotton plant leaf. Our AI processes images instantly.",
        color: "from-emerald-500 to-teal-500",
    },
    {
        icon: Microscope,
        title: "AI-Powered Analysis",
        desc: "Advanced vision models identify diseases with high precision, analysing colour patterns, lesions and leaf morphology.",
        color: "from-amber-500 to-orange-500",
    },
    {
        icon: Shield,
        title: "Treatment Guidance",
        desc: "Receive actionable treatment recommendations and preventive care tips tailored to the detected condition.",
        color: "from-violet-500 to-purple-500",
    },
    {
        icon: BarChart3,
        title: "Disease Database",
        desc: "Explore a comprehensive catalogue of cotton plant diseases with symptoms, causes, and severity information.",
        color: "from-sky-500 to-blue-500",
    },
];

/* ─── diseases preview ─── */
const diseasePreview = [
    { icon: Bug, name: "Bacterial Blight", severity: "High" },
    { icon: Sprout, name: "Fusarium Wilt", severity: "High" },
    { icon: Leaf, name: "Leaf Curl Virus", severity: "Moderate" },
    { icon: Sun, name: "Alternaria Leaf Spot", severity: "Moderate" },
];

/* ─── how it works ─── */
const steps = [
    {
        step: "01",
        title: "Capture",
        desc: "Take a clear photo of the affected cotton leaf or use an existing image from your gallery.",
    },
    {
        step: "02",
        title: "Upload",
        desc: "Drag & drop or browse to upload the leaf image to our analysis tool.",
    },
    {
        step: "03",
        title: "Analyze",
        desc: "Our AI vision model scans the image and identifies diseases within seconds.",
    },
    {
        step: "04",
        title: "Act",
        desc: "Get detailed diagnosis with treatment recommendations and prevention tips.",
    },
];

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* ────────── HERO ────────── */}
            <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
                {/* animated bg blobs */}
                <div className="absolute top-20 -left-32 w-96 h-96 bg-primary/8 rounded-full blur-3xl animate-pulse pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse pointer-events-none" style={{ animationDelay: "1s" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

                <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Text */}
                        <div className="space-y-8 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                                <Zap className="w-3.5 h-3.5 text-primary" />
                                <span className="text-xs font-body font-semibold text-primary">AI-Powered Diagnostics</span>
                            </div>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-foreground leading-[1.1]">
                                Hybrid Machine Learning Model for{" "}
                                <span className="text-gradient-hero">Accurate Cotton Disease Identification</span>
                            </h1>

                            <p className="text-lg text-muted-foreground font-body max-w-lg mx-auto lg:mx-0 leading-relaxed">
                                Upload a photo of your cotton leaf and get instant disease detection,
                                symptom analysis, and treatment recommendations — all powered by advanced AI vision models.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                                <Link
                                    to="/analyze"
                                    className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-body font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-300"
                                >
                                    Start Analysis
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <Link
                                    to="/diseases"
                                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border-2 border-border text-foreground font-body font-semibold text-sm hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
                                >
                                    View Diseases
                                </Link>
                            </div>
                        </div>

                        {/* Hero Image */}
                        <div className="relative flex justify-center lg:justify-end">
                            <div className="relative w-full max-w-md">
                                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-transparent blur-2xl" />
                                <img
                                    src="/cotton-hero.png"
                                    alt="Cotton field"
                                    className="relative w-full rounded-2xl shadow-2xl shadow-primary/10 border border-border/50 object-cover aspect-[4/3]"
                                />
                                {/* Floating badge */}
                                <div className="absolute -bottom-4 -left-4 px-4 py-2.5 rounded-xl bg-card border border-border shadow-lg flex items-center gap-2 animate-bounce" style={{ animationDuration: "3s" }}>
                                    <div className="p-1.5 rounded-lg bg-success/15">
                                        <Shield className="w-4 h-4 text-success" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-body font-bold text-foreground">AI Protected</p>
                                        <p className="text-[10px] text-muted-foreground font-body">Real-time detection</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ────────── STATS ────────── */}
            <section className="py-12 border-y border-border/50 bg-card/30">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((s) => (
                            <div key={s.label} className="text-center space-y-1">
                                <p className="text-3xl md:text-4xl font-display font-bold text-gradient-hero">{s.value}</p>
                                <p className="text-sm text-muted-foreground font-body">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ────────── FEATURES ────────── */}
            <section className="py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                        <span className="inline-block text-xs font-body font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">Features</span>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                            Everything You Need to{" "}
                            <span className="text-gradient-hero">Diagnose</span> Cotton Diseases
                        </h2>
                        <p className="text-muted-foreground font-body">
                            From instant image analysis to comprehensive treatment plans
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((f) => (
                            <div
                                key={f.title}
                                className="group relative p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-1"
                            >
                                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${f.color} mb-4 shadow-lg`}>
                                    <f.icon className="w-5 h-5 text-white" />
                                </div>
                                <h3 className="font-display font-bold text-lg text-foreground mb-2">{f.title}</h3>
                                <p className="text-sm text-muted-foreground font-body leading-relaxed">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ────────── HOW IT WORKS ────────── */}
            <section className="py-20 md:py-28 bg-card/30 border-y border-border/50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                        <span className="inline-block text-xs font-body font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">How It Works</span>
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                            Four Simple <span className="text-gradient-hero">Steps</span>
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {steps.map((s, i) => (
                            <div key={s.step} className="relative text-center group">
                                {/* Connector line */}
                                {i < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-primary/30 to-transparent" />
                                )}
                                <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border-2 border-primary/20 mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                                    <span className="text-lg font-display font-bold text-primary">{s.step}</span>
                                </div>
                                <h3 className="font-display font-bold text-foreground mb-2">{s.title}</h3>
                                <p className="text-sm text-muted-foreground font-body leading-relaxed">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ────────── DISEASES TEASER ────────── */}
            <section className="py-20 md:py-28">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <span className="inline-block text-xs font-body font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">Disease Database</span>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                                Comprehensive <span className="text-gradient-hero">Disease</span> Reference
                            </h2>
                            <p className="text-muted-foreground font-body leading-relaxed">
                                Explore our detailed database of cotton plant diseases. Learn about symptoms, causes,
                                severity levels, and recommended treatments for each disease affecting cotton crops worldwide.
                            </p>
                            <Link
                                to="/diseases"
                                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-body font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-300"
                            >
                                Explore All Diseases
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {diseasePreview.map((d) => (
                                <div
                                    key={d.name}
                                    className="group p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    <div className="p-2.5 rounded-xl bg-destructive/10 inline-flex mb-3 group-hover:bg-destructive/15 transition-colors">
                                        <d.icon className="w-5 h-5 text-destructive" />
                                    </div>
                                    <h4 className="font-display font-bold text-foreground text-sm mb-1">{d.name}</h4>
                                    <span
                                        className={`text-[10px] font-body font-semibold px-2 py-0.5 rounded-full ${d.severity === "High"
                                            ? "bg-destructive/15 text-destructive"
                                            : "bg-warning/15 text-warning"
                                            }`}
                                    >
                                        {d.severity} Severity
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ────────── CTA ────────── */}
            <section className="py-20 md:py-28">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary to-primary/80 p-10 md:p-16 text-center shadow-2xl shadow-primary/20">
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMS41IiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-50" />
                        <div className="relative space-y-6">
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground">
                                Ready to Protect Your Crops?
                            </h2>
                            <p className="text-primary-foreground/80 font-body max-w-lg mx-auto">
                                Start analyzing your cotton leaves today. Early detection is the key to healthy crops and better yields.
                            </p>
                            <Link
                                to="/analyze"
                                className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-primary font-body font-bold text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
                            >
                                Start Free Analysis
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default LandingPage;
