import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    Search,
    Bug,
    Leaf,
    AlertTriangle,
    ChevronDown,
    ChevronUp,
    Pill,
    Eye,
    ShieldAlert,
    TreeDeciduous,
    Droplets,
    Wind,
    Thermometer,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Disease Data ─── */
export interface CottonDisease {
    id: number;
    name: string;
    scientificName: string;
    icon: typeof Bug;
    severity: "Low" | "Moderate" | "High" | "Critical";
    category: string;
    causedBy: string;
    description: string;
    symptoms: string[];
    treatment: string[];
    prevention: string[];
    affectedParts: string[];
    season: string;
    spreadMethod: string;
}

const diseases: CottonDisease[] = [
    {
        id: 1,
        name: "Bacterial Blight",
        scientificName: "Xanthomonas citri subsp. malvacearum",
        icon: Bug,
        severity: "High",
        category: "Bacterial",
        causedBy: "Bacteria (Xanthomonas citri subsp. malvacearum)",
        description:
            "Bacterial blight is one of the most destructive diseases of cotton worldwide. It causes angular water-soaked lesions on leaves that turn brown and necrotic, leading to defoliation and significant yield losses. The disease can affect leaves, stems, bolls, and even the entire plant.",
        symptoms: [
            "Angular, water-soaked spots on leaves that turn dark brown to black",
            "Vein-blackening (black arm) on leaves and stems",
            "Boll rot with dark, sunken lesions on cotton bolls",
            "Premature defoliation and wilting of affected branches",
            "Dark streaks on stems and petioles",
        ],
        treatment: [
            "Apply copper-based bactericides (Bordeaux mixture 1%)",
            "Use streptomycin sulfate sprays at recommended dosage",
            "Remove and destroy infected plant debris",
            "Use certified disease-free seeds treated with acid delinting",
            "Apply bio-control agents like Pseudomonas fluorescens",
        ],
        prevention: [
            "Plant resistant cotton varieties (e.g., MCU-5, Surabhi)",
            "Follow crop rotation with non-host crops for 2-3 years",
            "Avoid overhead irrigation to reduce leaf wetness",
            "Acid-delint seeds before planting",
            "Maintain field sanitation by removing crop residues",
        ],
        affectedParts: ["Leaves", "Stems", "Bolls", "Petioles"],
        season: "Kharif (June – November)",
        spreadMethod: "Wind-driven rain, contaminated seeds, insects",
    },
    {
        id: 2,
        name: "Fusarium Wilt",
        scientificName: "Fusarium oxysporum f. sp. vasinfectum",
        icon: TreeDeciduous,
        severity: "Critical",
        category: "Fungal",
        causedBy: "Fungus (Fusarium oxysporum f. sp. vasinfectum)",
        description:
            "Fusarium wilt is a soil-borne fungal disease that blocks the vascular system of cotton plants, restricting water and nutrient transport. It causes progressive wilting, yellowing, and eventual death of the plant. The pathogen can survive in soil for many years.",
        symptoms: [
            "Wilting of leaves on one side of the plant (asymmetric wilting)",
            "Yellowing and browning of leaves starting from older leaves",
            "Dark brown discolouration in the vascular tissue (visible when cut)",
            "Stunted growth and reduced boll formation",
            "Complete plant death in severe cases",
        ],
        treatment: [
            "No effective chemical control once infection establishes",
            "Apply carbendazim or thiophanate-methyl as soil drench",
            "Use bio-control agents: Trichoderma viride and T. harzianum",
            "Soil solarisation during hot summer months",
            "Apply neem cake to suppress soil-borne pathogens",
        ],
        prevention: [
            "Use wilt-resistant varieties (e.g., PKV-081, LRA-5166)",
            "Practice crop rotation with cereals (3-4 year cycle)",
            "Improve soil drainage and avoid waterlogging",
            "Treat seeds with Trichoderma viride (4 g/kg seeds)",
            "Maintain optimal soil pH (6.5-7.5) through soil amendments",
        ],
        affectedParts: ["Roots", "Vascular System", "Entire Plant"],
        season: "All seasons (soil-borne)",
        spreadMethod: "Contaminated soil, infected seeds, irrigation water",
    },
    {
        id: 3,
        name: "Cotton Leaf Curl Virus (CLCuV)",
        scientificName: "Cotton leaf curl Multan virus (CLCuMuV)",
        icon: Leaf,
        severity: "Critical",
        category: "Viral",
        causedBy: "Begomovirus (transmitted by whitefly – Bemisia tabaci)",
        description:
            "Cotton leaf curl virus disease (CLCuD) is one of the most devastating viral diseases of cotton in the Indian subcontinent. It is transmitted by the whitefly Bemisia tabaci and causes severe leaf curling, stunting, and can result in complete crop failure.",
        symptoms: [
            "Upward or downward curling of leaves giving a cup-shaped appearance",
            "Thickening and darkening of veins (vein enation)",
            "Small outgrowths (enations) on the underside of leaves",
            "Stunted plant growth with shortened internodes",
            "Reduced boll size and poor fibre quality",
        ],
        treatment: [
            "No direct cure for viral infection",
            "Control whitefly vector using imidacloprid (0.3 ml/L) spray",
            "Apply neem-based insecticides (neem oil 2%) for whitefly management",
            "Remove and destroy infected plants immediately",
            "Use yellow sticky traps to monitor and reduce whitefly population",
        ],
        prevention: [
            "Plant virus-resistant/tolerant varieties (Bt cotton hybrids)",
            "Sow early in the recommended planting window",
            "Control alternate weed hosts around the field",
            "Use reflective mulches to repel whiteflies",
            "Avoid planting cotton near tomato or other host crops",
        ],
        affectedParts: ["Leaves", "Stems", "Bolls"],
        season: "July – October (peak whitefly season)",
        spreadMethod: "Whitefly (Bemisia tabaci) vector transmission",
    },
    {
        id: 4,
        name: "Alternaria Leaf Spot",
        scientificName: "Alternaria macrospora / A. alternata",
        icon: Droplets,
        severity: "Moderate",
        category: "Fungal",
        causedBy: "Fungus (Alternaria macrospora and A. alternata)",
        description:
            "Alternaria leaf spot is a common foliar disease of cotton that produces small, circular brown spots with concentric rings on leaves. In severe cases, it causes significant defoliation and reduces the photosynthetic capacity of the plant.",
        symptoms: [
            "Small, circular to irregular brown spots (1-5 mm) on leaves",
            "Concentric rings (target-board pattern) within lesions",
            "Spots coalesce to form larger necrotic areas",
            "Premature defoliation in severe infections",
            "Boll rot with dark, sunken spots on developing bolls",
        ],
        treatment: [
            "Spray mancozeb (0.25%) or copper oxychloride (0.3%) at disease onset",
            "Apply propiconazole (0.1%) for advanced infections",
            "Use carbendazim + mancozeb combination (0.2%)",
            "Remove and destroy severely infected plant debris",
            "Apply bio-agents like Pseudomonas fluorescens foliar spray",
        ],
        prevention: [
            "Maintain proper plant spacing for air circulation",
            "Avoid excessive nitrogen fertilization",
            "Follow balanced fertilisation (NPK in right proportions)",
            "Rotate crops with non-host plants",
            "Treat seeds with fungicides before sowing",
        ],
        affectedParts: ["Leaves", "Bolls", "Stems"],
        season: "August – October (humid conditions)",
        spreadMethod: "Wind-borne spores, rain splash, contaminated seeds",
    },
    {
        id: 5,
        name: "Grey Mildew (Areolate Mildew)",
        scientificName: "Ramularia areola",
        icon: Wind,
        severity: "Moderate",
        category: "Fungal",
        causedBy: "Fungus (Ramularia areola)",
        description:
            "Grey mildew, also known as areolate mildew, causes angular pale spots on the upper leaf surface with powdery white fungal growth on the undersurface. It thrives in cool, humid conditions and can cause significant defoliation in susceptible varieties.",
        symptoms: [
            "Angular whitish to pale green spots limited by veins on upper leaf surface",
            "White to greyish powdery fungal growth on the lower leaf surface",
            "Yellowish discoloration surrounding infected areas",
            "Premature defoliation leading to boll exposure",
            "Reduced fibre quality due to early boll opening",
        ],
        treatment: [
            "Spray wettable sulfur (0.2%) at first sign of disease",
            "Apply carbendazim (0.1%) or propiconazole (0.1%)",
            "Use Trichoderma-based bio-fungicides",
            "Apply potassium-based foliar feeds to strengthen plant immunity",
            "Alternate fungicide groups to prevent resistance buildup",
        ],
        prevention: [
            "Plant tolerant varieties suited for the region",
            "Avoid late sowing which coincides with favourable disease conditions",
            "Ensure adequate plant spacing for ventilation",
            "Avoid excessive irrigation especially in humid periods",
            "Remove volunteer cotton plants and crop residue",
        ],
        affectedParts: ["Leaves", "Bolls (indirect)"],
        season: "September – November (cool, humid months)",
        spreadMethod: "Airborne conidia, rain, dew conditions",
    },
    {
        id: 6,
        name: "Root Rot / Damping Off",
        scientificName: "Rhizoctonia solani / Pythium spp.",
        icon: AlertTriangle,
        severity: "High",
        category: "Fungal",
        causedBy: "Fungi (Rhizoctonia solani, Pythium spp., Fusarium spp.)",
        description:
            "Root rot and damping off are soil-borne diseases that attack cotton seedlings and mature plants. Pre-emergence damping off kills seeds before they emerge, while post-emergence damping off causes seedlings to collapse. Root rot in mature plants leads to wilting and death.",
        symptoms: [
            "Seeds rot before germinating (pre-emergence damping off)",
            "Seedlings collapse at the soil line with water-soaked stems",
            "Brown to dark discoloration on roots and lower stems",
            "Shredding or peeling of root bark in mature plants",
            "Sudden wilting and death of plants, often in patches",
        ],
        treatment: [
            "Treat seeds with metalaxyl + mancozeb (Ridomil MZ) at 2g/kg seed",
            "Drench soil with copper oxychloride (0.3%) around infected plants",
            "Apply Trichoderma viride as soil amendment (2.5 kg/ha)",
            "Improve soil aeration through light cultivation",
            "Uproot and destroy severely affected plants",
        ],
        prevention: [
            "Ensure well-drained planting beds and avoid waterlogging",
            "Seed treatment with fungicides (thiram 3g/kg or captan 2g/kg)",
            "Add organic matter to improve soil structure and drainage",
            "Avoid deep planting of seeds",
            "Practice crop rotation with non-susceptible crops",
        ],
        affectedParts: ["Roots", "Seeds", "Seedlings", "Lower Stems"],
        season: "Sowing season (June-July); waterlogged conditions",
        spreadMethod: "Contaminated soil, waterlogging, infected seeds",
    },
    {
        id: 7,
        name: "Cercospora Leaf Spot",
        scientificName: "Cercospora gossypina",
        icon: Thermometer,
        severity: "Low",
        category: "Fungal",
        causedBy: "Fungus (Cercospora gossypina)",
        description:
            "Cercospora leaf spot appears as reddish-brown to dark brown circular spots on cotton leaves, typically appearing in the later growth stages. While usually not as devastating individually, heavy infections can cause premature defoliation.",
        symptoms: [
            "Circular, reddish-brown spots (2-10 mm) on older leaves",
            "Dark brown borders with lighter centres in mature lesions",
            "Spots may have yellow halos around them",
            "Progressive defoliation from lower canopy upward",
            "Reduced photosynthetic area affecting boll development",
        ],
        treatment: [
            "Foliar spray of mancozeb (0.25%) at 15-day intervals",
            "Apply carbendazim (0.1%) for moderate to severe infections",
            "Use chlorothalonil-based fungicides as protective sprays",
            "Ensure proper nutrient management (especially potassium)",
            "Apply bio-control agents as preventive measures",
        ],
        prevention: [
            "Maintain balanced nutrition especially potassium levels",
            "Ensure proper spacing between plants for airflow",
            "Remove lower senescing leaves to reduce inoculum",
            "Avoid water stress that predisposes plants to infection",
            "Choose varieties with field tolerance to leaf spots",
        ],
        affectedParts: ["Leaves", "Petioles"],
        season: "Late season (October – November)",
        spreadMethod: "Wind-borne spores, rain splash",
    },
];

/* ─── Severity colors ─── */
const severityConfig: Record<string, { bg: string; text: string; dot: string }> = {
    Low: { bg: "bg-emerald-500/10", text: "text-emerald-600", dot: "bg-emerald-500" },
    Moderate: { bg: "bg-amber-500/10", text: "text-amber-600", dot: "bg-amber-500" },
    High: { bg: "bg-orange-500/10", text: "text-orange-600", dot: "bg-orange-500" },
    Critical: { bg: "bg-red-500/10", text: "text-red-600", dot: "bg-red-500" },
};

const categoryConfig: Record<string, { bg: string; text: string }> = {
    Bacterial: { bg: "bg-sky-500/10", text: "text-sky-600" },
    Fungal: { bg: "bg-violet-500/10", text: "text-violet-600" },
    Viral: { bg: "bg-pink-500/10", text: "text-pink-600" },
};

/* ─── Component ─── */
const DiseasesPage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string>("All");

    const categories = ["All", "Bacterial", "Fungal", "Viral"];

    const filtered = diseases.filter((d) => {
        const matchesSearch =
            d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            d.scientificName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            d.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || d.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const toggleExpand = (id: number) => {
        setExpandedId(expandedId === id ? null : id);
    };

    /* Severity distribution */
    const severityCounts = {
        Low: diseases.filter((d) => d.severity === "Low").length,
        Moderate: diseases.filter((d) => d.severity === "Moderate").length,
        High: diseases.filter((d) => d.severity === "High").length,
        Critical: diseases.filter((d) => d.severity === "Critical").length,
    };

    const categoryCounts = {
        Bacterial: diseases.filter((d) => d.category === "Bacterial").length,
        Fungal: diseases.filter((d) => d.category === "Fungal").length,
        Viral: diseases.filter((d) => d.category === "Viral").length,
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 pt-24 pb-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Breadcrumb */}
                    <Link
                        to="/"
                        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors font-body mb-8"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        Back to Home
                    </Link>

                    {/* Header */}
                    <div className="text-center space-y-4 mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                            <ShieldAlert className="w-3.5 h-3.5 text-primary" />
                            <span className="text-xs font-body font-semibold text-primary">Disease Database</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                            Cotton Plant <span className="text-gradient-hero">Disease</span> Encyclopedia
                        </h1>
                        <p className="text-muted-foreground font-body max-w-lg mx-auto">
                            Comprehensive reference of {diseases.length} major diseases affecting cotton plants with detailed symptoms, treatments, and prevention strategies.
                        </p>
                    </div>

                    {/* ────── Stats Overview ────── */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                        <div className="p-5 rounded-2xl bg-card border border-border/50 text-center space-y-1 hover:shadow-lg transition-shadow duration-300">
                            <p className="text-3xl font-display font-bold text-gradient-hero">{diseases.length}</p>
                            <p className="text-xs text-muted-foreground font-body font-medium">Total Diseases</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-card border border-border/50 text-center space-y-1 hover:shadow-lg transition-shadow duration-300">
                            <p className="text-3xl font-display font-bold text-gradient-hero">{categoryCounts.Fungal}</p>
                            <p className="text-xs text-muted-foreground font-body font-medium">Fungal Diseases</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-card border border-border/50 text-center space-y-1 hover:shadow-lg transition-shadow duration-300">
                            <p className="text-3xl font-display font-bold text-gradient-hero">{categoryCounts.Bacterial}</p>
                            <p className="text-xs text-muted-foreground font-body font-medium">Bacterial Diseases</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-card border border-border/50 text-center space-y-1 hover:shadow-lg transition-shadow duration-300">
                            <p className="text-3xl font-display font-bold text-gradient-hero">{categoryCounts.Viral}</p>
                            <p className="text-xs text-muted-foreground font-body font-medium">Viral Diseases</p>
                        </div>
                    </div>

                    {/* ────── Severity Distribution ────── */}
                    <div className="p-6 rounded-2xl bg-card border border-border/50 mb-10">
                        <h3 className="font-display font-bold text-foreground mb-4">Severity Distribution</h3>
                        <div className="flex gap-3 flex-wrap">
                            {Object.entries(severityCounts).map(([level, count]) => {
                                const cfg = severityConfig[level];
                                return (
                                    <div
                                        key={level}
                                        className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl ${cfg.bg} border border-transparent`}
                                    >
                                        <div className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
                                        <span className={`text-sm font-body font-semibold ${cfg.text}`}>
                                            {level}
                                        </span>
                                        <span className={`text-lg font-display font-bold ${cfg.text}`}>{count}</span>
                                    </div>
                                );
                            })}
                        </div>
                        {/* Visual bar */}
                        <div className="mt-4 flex rounded-full overflow-hidden h-3 bg-muted/50">
                            {Object.entries(severityCounts).map(([level, count]) => {
                                const cfg = severityConfig[level];
                                const pct = (count / diseases.length) * 100;
                                return (
                                    <div
                                        key={level}
                                        className={`${cfg.dot} transition-all duration-500`}
                                        style={{ width: `${pct}%` }}
                                        title={`${level}: ${count} disease${count > 1 ? "s" : ""}`}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    {/* ────── Search & Filter ────── */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search diseases by name, type..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border/50 text-foreground font-body text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                            />
                        </div>
                        <div className="flex gap-2">
                            {categories.map((cat) => {
                                const isActive = cat === selectedCategory;
                                return (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-4 py-2 rounded-xl text-sm font-body font-medium transition-all duration-200 ${isActive
                                                ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                                : "bg-card border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/30"
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* ────── Disease Cards ────── */}
                    <div className="space-y-4">
                        {filtered.length === 0 && (
                            <div className="text-center py-16 space-y-3">
                                <Bug className="w-12 h-12 text-muted-foreground/30 mx-auto" />
                                <p className="text-muted-foreground font-body">No diseases match your search.</p>
                            </div>
                        )}

                        {filtered.map((disease) => {
                            const isExpanded = expandedId === disease.id;
                            const sevCfg = severityConfig[disease.severity];
                            const catCfg = categoryConfig[disease.category];

                            return (
                                <div
                                    key={disease.id}
                                    className={`rounded-2xl border transition-all duration-300 overflow-hidden ${isExpanded
                                            ? "border-primary/30 shadow-xl shadow-primary/5 bg-card"
                                            : "border-border/50 bg-card hover:border-primary/20 hover:shadow-lg"
                                        }`}
                                >
                                    {/* Header row */}
                                    <button
                                        onClick={() => toggleExpand(disease.id)}
                                        className="w-full flex items-center gap-4 p-5 text-left"
                                    >
                                        <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                                            <disease.icon className="w-5 h-5 text-primary" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap mb-1">
                                                <h3 className="font-display font-bold text-foreground text-lg">{disease.name}</h3>
                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-body font-semibold ${sevCfg.bg} ${sevCfg.text}`}>
                                                    {disease.severity}
                                                </span>
                                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-body font-semibold ${catCfg.bg} ${catCfg.text}`}>
                                                    {disease.category}
                                                </span>
                                            </div>
                                            <p className="text-xs text-muted-foreground font-body italic truncate">{disease.scientificName}</p>
                                        </div>
                                        <div className="shrink-0 p-1.5 rounded-lg bg-muted/50">
                                            {isExpanded ? (
                                                <ChevronUp className="w-4 h-4 text-muted-foreground" />
                                            ) : (
                                                <ChevronDown className="w-4 h-4 text-muted-foreground" />
                                            )}
                                        </div>
                                    </button>

                                    {/* Expanded details */}
                                    {isExpanded && (
                                        <div className="px-5 pb-6 pt-0 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300 border-t border-border/30">
                                            {/* Info grid */}
                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-5">
                                                {[
                                                    { label: "Caused By", value: disease.causedBy },
                                                    { label: "Affected Parts", value: disease.affectedParts.join(", ") },
                                                    { label: "Season", value: disease.season },
                                                    { label: "Spread Method", value: disease.spreadMethod },
                                                ].map((info) => (
                                                    <div key={info.label} className="p-3 rounded-xl bg-muted/30 space-y-1">
                                                        <p className="text-[10px] font-body font-semibold text-muted-foreground uppercase tracking-wider">{info.label}</p>
                                                        <p className="text-xs font-body text-foreground leading-relaxed">{info.value}</p>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Description */}
                                            <div>
                                                <p className="text-sm text-muted-foreground font-body leading-relaxed">{disease.description}</p>
                                            </div>

                                            {/* Symptoms */}
                                            <div>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <Eye className="w-4 h-4 text-primary" />
                                                    <h4 className="font-body font-semibold text-sm text-foreground">Symptoms</h4>
                                                </div>
                                                <ul className="space-y-2">
                                                    {disease.symptoms.map((s, i) => (
                                                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                                                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                                                            {s}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-6">
                                                {/* Treatment */}
                                                <div>
                                                    <div className="flex items-center gap-2 mb-3">
                                                        <Pill className="w-4 h-4 text-primary" />
                                                        <h4 className="font-body font-semibold text-sm text-foreground">Treatment</h4>
                                                    </div>
                                                    <ul className="space-y-2">
                                                        {disease.treatment.map((t, i) => (
                                                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                                                                {t}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {/* Prevention */}
                                                <div>
                                                    <div className="flex items-center gap-2 mb-3">
                                                        <Leaf className="w-4 h-4 text-success" />
                                                        <h4 className="font-body font-semibold text-sm text-foreground">Prevention</h4>
                                                    </div>
                                                    <ul className="space-y-2">
                                                        {disease.prevention.map((p, i) => (
                                                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-success shrink-0" />
                                                                {p}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* ────── CTA ────── */}
                    <div className="mt-16 text-center space-y-4">
                        <h3 className="text-xl font-display font-bold text-foreground">
                            Suspect a disease on your cotton plant?
                        </h3>
                        <p className="text-sm text-muted-foreground font-body">
                            Upload a leaf image and let our AI identify it instantly.
                        </p>
                        <Link
                            to="/analyze"
                            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-primary text-primary-foreground font-body font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] transition-all duration-300"
                        >
                            Analyze Your Leaf
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default DiseasesPage;
