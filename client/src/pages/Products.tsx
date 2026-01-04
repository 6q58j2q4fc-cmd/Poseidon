import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Cpu, Zap, Shield, Waves } from "lucide-react";
import { Link } from "wouter";

export default function Products() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b-2 border-accent bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex items-center justify-between h-20">
          <Link href="/">
            <a className="flex items-center gap-3">
              <img
                src="/images/poseidon-logo.png"
                alt="Poseidon Defense Industries"
                className="h-16 w-16"
              />
              <div>
                <div className="text-xs font-semibold text-accent">POSEIDON™</div>
                <span className="font-display font-bold text-lg">Defense Industries</span>
              </div>
            </a>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about">
              <a className="text-sm font-semibold hover:text-accent transition-colors">About</a>
            </Link>
            <Link href="/products">
              <a className="text-sm font-semibold hover:text-accent transition-colors">Products</a>
            </Link>
            <Link href="/capabilities">
              <a className="text-sm font-semibold hover:text-accent transition-colors">Capabilities</a>
            </Link>
            <Link href="/contact">
              <a className="text-sm font-semibold hover:text-accent transition-colors">Contact</a>
            </Link>
          </div>
          <Button size="sm" className="bg-accent hover:bg-accent/90 text-secondary">
            Inquire Now
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-20">
          <div className="container">
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Sea Forge™ Revolutionary AI 3D Printing Technology
            </h1>
            <p className="text-xl max-w-3xl">
              Advanced manufacturing systems engineered for defense platforms. Stable, secure, and mission-critical.
            </p>
          </div>
        </section>

        {/* Products Overview */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container">
            <h2 className="font-display text-4xl font-bold mb-16 text-center">Core Products</h2>
            <div className="grid md:grid-cols-2 gap-12">
              {[
                {
                  icon: Cpu,
                  title: "Sea Forge™ Maritime System",
                  description: "Specialized for naval platforms and maritime operations. Advanced AI prediction and hybrid damping for stable manufacturing at sea.",
                  features: [
                    "Wire-fed additive manufacturing",
                    "AI-driven wave motion prediction",
                    "Hybrid damping stabilization",
                    "No powder/gas hazards",
                    "Operational in turbulent seas"
                  ]
                },
                {
                  icon: Zap,
                  title: "Sea Forge™ Land Platform",
                  description: "Integrated system for ground-based defense operations. Rapid deployment and logistics optimization.",
                  features: [
                    "Mobile deployment capability",
                    "Rapid setup and operation",
                    "Advanced material support",
                    "Real-time diagnostics",
                    "Supply chain integration"
                  ]
                },
                {
                  icon: Shield,
                  title: "Sea Forge™ Aerospace Edition",
                  description: "Precision manufacturing for aerial and space-based platforms. Extreme reliability and performance standards.",
                  features: [
                    "Precision component manufacturing",
                    "Advanced material compatibility",
                    "Aerospace-grade quality",
                    "Extended operational range",
                    "Redundant safety systems"
                  ]
                },
                {
                  icon: Waves,
                  title: "Sea Forge™ AI Control System",
                  description: "Proprietary AI module for predictive analytics and real-time system optimization across all platforms.",
                  features: [
                    "Predictive analytics engine",
                    "Real-time optimization",
                    "Decision support systems",
                    "Performance monitoring",
                    "Autonomous operation modes"
                  ]
                }
              ].map((product, i) => (
                <Card key={i} className="p-8 border-2 border-accent/30 hover:border-accent transition-colors">
                  <product.icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="font-display font-bold text-2xl mb-3">{product.title}</h3>
                  <p className="text-muted-foreground mb-6">{product.description}</p>
                  <div className="space-y-2">
                    {product.features.map((feature, j) => (
                      <div key={j} className="flex gap-2">
                        <span className="text-accent font-bold">✓</span>
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="py-20 md:py-32 bg-muted/20">
          <div className="container">
            <h2 className="font-display text-4xl font-bold mb-12 text-center">Technical Excellence</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  metric: "<15 μm",
                  label: "Precision Stability",
                  detail: "Consistent accuracy in turbulent environments"
                },
                {
                  metric: "95%",
                  label: "Lead Time Reduction",
                  detail: "From 90 days to 4.5 days average"
                },
                {
                  metric: "514%",
                  label: "3-Year ROI",
                  detail: "Cumulative financial impact"
                }
              ].map((spec, i) => (
                <Card key={i} className="p-8 border-2 border-accent text-center">
                  <div className="text-4xl font-display font-bold text-accent mb-2">
                    {spec.metric}
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2">{spec.label}</h3>
                  <p className="text-muted-foreground text-sm">{spec.detail}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-secondary text-secondary-foreground">
          <div className="container text-center max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-bold mb-6">
              Ready to Transform Your Defense Capabilities?
            </h2>
            <p className="text-lg mb-8">
              Contact Poseidon Defense Industries to explore Sea Forge™ Revolutionary AI 3D Printing Technology for your platform.
            </p>
            <Link href="/contact">
              <a>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-secondary">
                  Request Product Information
                </Button>
              </a>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground border-t-2 border-accent">
        <div className="container py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-start">
              <img
                src="/images/poseidon-logo.png"
                alt="Poseidon Defense Industries"
                className="h-20 w-20 mb-4"
              />
              <h3 className="font-display font-bold text-lg mb-2">Poseidon™ Defense Industries</h3>
              <p className="text-sm text-secondary-foreground/80">Maritime Superiority Systems</p>
            </div>
            <div>
              <h4 className="font-display font-bold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <Link href="/"><a className="hover:text-accent transition-colors">Home</a></Link>
                <Link href="/about"><a className="hover:text-accent transition-colors">About</a></Link>
                <Link href="/products"><a className="hover:text-accent transition-colors">Products</a></Link>
                <Link href="/contact"><a className="hover:text-accent transition-colors">Contact</a></Link>
              </div>
            </div>
            <div className="text-4xl">🇺🇸</div>
          </div>
          <div className="border-t border-secondary-foreground/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary-foreground/60">
              <p>© 2025 Poseidon Defense Industries LLC. All Rights Reserved.</p>
              <p>Sea Forge™ Technology - Patent Pending</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
