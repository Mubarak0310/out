import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Activity, Database, PlusSquare, Hexagon } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Database", icon: Database },
    { href: "/generate", label: "New Optimization", icon: PlusSquare },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background text-foreground">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 border-r border-border bg-card/50 backdrop-blur-sm flex flex-col z-10 relative">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
            <Hexagon size={18} className="animate-pulse duration-3000" />
          </div>
          <div>
            <h1 className="font-mono font-bold text-sm tracking-widest text-primary text-glow uppercase">STIGLER.OS</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Engine v1.0.4</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <div className="text-xs font-mono text-muted-foreground mb-4 pl-2 uppercase tracking-widest">Modules</div>
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-all duration-200
                  ${isActive
                    ? "bg-primary/10 text-primary border border-primary/30 box-glow"
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground border border-transparent"}
                `}
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <div className="glass-panel p-3 rounded flex items-center gap-3 text-xs text-muted-foreground font-mono">
            <Activity size={14} className="text-primary" />
            <span>SYSTEM ONLINE</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-y-auto">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
        <div className="relative z-10 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
