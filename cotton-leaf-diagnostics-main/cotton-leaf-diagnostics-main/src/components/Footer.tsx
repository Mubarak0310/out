import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Brand */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 rounded-lg bg-primary/10">
                            <Leaf className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-display font-bold text-foreground text-sm leading-tight">Hybrid ML Cotton Disease Identification</span>
                    </div>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed max-w-xs">
                        Hybrid Machine Learning Model for Accurate Cotton Disease Identification. Helping farmers protect their crops with cutting-edge technology.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="font-body font-semibold text-foreground mb-3 text-sm">Quick Links</h4>
                    <ul className="space-y-2">
                        {[
                            { label: "Home", path: "/" },
                            { label: "Analyze Leaf", path: "/analyze" },
                            { label: "Disease Database", path: "/diseases" },
                        ].map((link) => (
                            <li key={link.path}>
                                <Link
                                    to={link.path}
                                    className="text-sm text-muted-foreground hover:text-primary transition-colors font-body"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Info */}
                <div>
                    <h4 className="font-body font-semibold text-foreground mb-3 text-sm">About</h4>
                    <p className="text-sm text-muted-foreground font-body leading-relaxed">
                        Hybrid Machine Learning Model for Accurate Cotton Disease Identification uses advanced AI vision models to detect diseases in cotton plant leaves.
                        Results are for guidance only — always consult an agronomist for treatment decisions.
                    </p>
                </div>
            </div>

            <div className="border-t border-border/50 mt-8 pt-6">
                <p className="text-center text-xs text-muted-foreground font-body">
                    © {new Date().getFullYear()} Hybrid ML Cotton Disease Identification. Built with AI for better agriculture.
                </p>
            </div>
        </div>
    </footer>
);

export default Footer;
