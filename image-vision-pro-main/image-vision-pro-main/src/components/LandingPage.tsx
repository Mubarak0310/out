import { motion } from "framer-motion";
import { Eye, Shield, Zap, Target, ArrowRight, Github } from "lucide-react";
import { Button } from "./ui/button";

interface LandingPageProps {
  onStart: () => void;
}

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Decorative background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <Eye className="h-6 w-6 text-primary iris-glow" />
          <span className="text-xl font-bold tracking-tight">IRIS VISION PRO</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#tech" className="hover:text-primary transition-colors">Technology</a>
          <a href="#security" className="hover:text-primary transition-colors">Security</a>
        </div>
        <Button variant="outline" className="border-primary/20 hover:bg-primary/5" onClick={onStart}>
          Launch App
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-6 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono-data mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            NEW: V1.0 POWERED BY TENSORFLOW.JS
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-gradient-to-b from-foreground to-foreground/50 bg-clip-text text-transparent leading-[1.1]">
            Next-Gen Image <br />
            <span className="text-primary tracking-tighter italic">Intelligence.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Real-time object detection in your browser. No servers, no tracking, complete privacy. 
            Experience the power of Google's COCO-SSD model locally on your hardware.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-lg font-semibold group rounded-full" onClick={onStart}>
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full border-border/40 bg-white/5 backdrop-blur-sm">
              <Github className="mr-2 h-5 w-5" />
              View Source
            </Button>
          </div>
        </motion.div>

        {/* Floating Mockup Preview */}
        <motion.div 
          className="mt-20 relative max-w-5xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="aspect-[16/9] rounded-2xl border border-white/10 bg-card/30 backdrop-blur-xl overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 via-transparent to-accent/5" />
            <div className="absolute inset-0 flex items-center justify-center opacity-40">
              <div className="w-full h-full scanline opacity-20" />
            </div>
            {/* Mock detection markers */}
            <div className="absolute top-[20%] left-[25%] border-2 border-primary rounded-sm p-4 w-40 h-40">
              <div className="absolute -top-6 left-0 bg-primary px-2 py-0.5 text-[10px] font-bold text-white uppercase">Human 98%</div>
            </div>
             <div className="absolute top-[40%] right-[20%] border-2 border-accent rounded-sm p-4 w-48 h-32">
              <div className="absolute -top-6 left-0 bg-accent px-2 py-0.5 text-[10px] font-bold text-white uppercase">Laptop 92%</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-muted-foreground">Built for speed, privacy, and precision.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: "Privacy First",
              desc: "All processing happens on your device. Your images never leave your browser."
            },
            {
              icon: Zap,
              title: "High Performance",
              desc: "Optimized for speed using hardware acceleration via WebGL."
            },
            {
              icon: Target,
              title: "Precise Detection",
              desc: "Identify over 80+ object classes with industry-leading accuracy."
            }
          ].map((f, i) => (
            <div key={i} className="p-8 rounded-2xl border border-border/40 bg-card/30 hover:bg-card/50 transition-colors group">
              <f.icon className="h-10 w-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-4">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section id="tech" className="py-24 px-6 bg-secondary/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Built with Open-Source Excellence</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Iris Vision Pro leverages the latest advancements in web technology and machine learning to deliver a seamless experience.
            </p>
            <ul className="space-y-4">
              {[
                "TensorFlow.js – Neural Network Engine",
                "COCO-SSD – Object Detection Framework",
                "React + Vite – High-Performance UI Layer",
                "Tailwind CSS – Modern Design System"
              ].map((t, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-medium">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="h-32 rounded-xl bg-card border border-border/50 flex items-center justify-center font-bold text-muted-foreground">Vite</div>
            <div className="h-32 rounded-xl bg-card border border-border/50 translate-y-4 flex items-center justify-center font-bold text-muted-foreground">React</div>
            <div className="h-32 rounded-xl bg-card border border-border/50 flex items-center justify-center font-bold text-muted-foreground">Tailwind</div>
            <div className="h-32 rounded-xl bg-card border border-border/50 translate-y-4 flex items-center justify-center font-bold text-muted-foreground text-center px-4">TensorFlow</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto p-12 rounded-3xl border border-primary/20 bg-gradient-to-b from-primary/10 to-transparent">
          <h2 className="text-4xl font-bold mb-6">Ready to see the future?</h2>
          <p className="text-muted-foreground mb-10 text-lg max-w-xl mx-auto">
            Join thousands of developers and researchers using Iris for local image intelligence.
          </p>
          <Button size="lg" className="h-14 px-10 text-lg font-semibold rounded-full shadow-[0_0_20px_-5px_hsl(var(--primary))]" onClick={onStart}>
            Get Started Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border/40 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3 grayscale opacity-50">
            <Eye className="h-5 w-5" />
            <span className="font-bold tracking-tight">IRIS VISION PRO</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2024 Iris Vision Pro. Open-source under MIT License.
          </div>
          <div className="flex items-center gap-6">
            <TwitterLogo className="h-5 w-5 hover:text-primary transition-colors cursor-pointer" />
            <Github className="h-5 w-5 hover:text-primary transition-colors cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
}

function TwitterLogo(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
