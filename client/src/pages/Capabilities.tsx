import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Wrench, Lightbulb, Rocket } from "lucide-react";
import { Link } from "wouter";

export default function Capabilities() {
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
              Defense Innovation Capabilities
            </h1>
            <p className="text-xl max-w-3xl">
              Comprehensive expertise spanning advanced manufacturing, AI systems, and integrated defense solutions.
            </p>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container">
            <h2 className="font-display text-4xl font-bold mb-16 text-center">Core Competencies</h2>
            <div className="grid md:grid-cols-2 gap-12">
              {[
                {
                  icon: Wrench,
                  title: "Advanced Manufacturing",
                  capabilities: [
                    "Additive manufacturing systems (wire-fed, powder-based)",
                    "Subtractive precision machining",
                    "Hybrid manufacturing processes",
                    "Material science and composites",
                    "Quality assurance and testing",
                    "Supply chain optimization"
                  ]
                },
                {
                  icon: Lightbulb,
                  title: "AI & Autonomous Systems",
                  capabilities: [
                    "Predictive analytics and modeling",
                    "Real-time system optimization",
                    "Machine learning algorithms",
                    "Decision support systems",
                    "Autonomous operation modes",
                    "Data analysis and visualization"
                  ]
                },
                {
                  icon: Rocket,
                  title: "Systems Integration",
                  capabilities: [
                    "Multi-platform system architecture",
                    "Sea, land, and aerospace integration",
                    "Logistics optimization",
                    "Operational readiness enhancement",
                    "Interoperability solutions",
                    "End-to-end system design"
                  ]
                },
                {
                  icon: CheckCircle2,
                  title: "Research & Development",
                  capabilities: [
                    "Next-generation manufacturing technologies",
                    "Advanced materials research",
                    "System architecture innovation",
                    "Prototype development",
                    "Testing and validation",
                    "Patent development and IP protection"
                  ]
                }
              ].map((capability, i) => (
                <Card key={i} className="p-8 border-2 border-accent/30 hover:border-accent transition-colors">
                  <capability.icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="font-display font-bold text-2xl mb-6">{capability.title}</h3>
                  <ul className="space-y-3">
                    {capability.capabilities.map((cap, j) => (
                      <li key={j} className="flex gap-3">
                        <span className="text-accent font-bold text-lg">▪</span>
                        <span className="text-muted-foreground">{cap}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Domain Expertise */}
        <section className="py-20 md:py-32 bg-muted/20">
          <div className="container">
            <h2 className="font-display text-4xl font-bold mb-16 text-center">Domain Expertise</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  domain: "Maritime Defense",
                  expertise: [
                    "Naval platform integration",
                    "Submarine systems",
                    "Coastal operations",
                    "Fleet logistics",
                    "Ocean environment engineering"
                  ]
                },
                {
                  domain: "Land Operations",
                  expertise: [
                    "Ground vehicle systems",
                    "Tactical deployment",
                    "Mobile operations",
                    "Supply chain management",
                    "Rapid response logistics"
                  ]
                },
                {
                  domain: "Aerospace Systems",
                  expertise: [
                    "Aircraft manufacturing",
                    "Space platform systems",
                    "Precision components",
                    "Extreme environment engineering",
                    "Autonomous flight systems"
                  ]
                }
              ].map((domain, i) => (
                <Card key={i} className="p-8 border-2 border-accent/20">
                  <h3 className="font-display font-bold text-xl mb-6 text-accent">{domain.domain}</h3>
                  <ul className="space-y-3">
                    {domain.expertise.map((exp, j) => (
                      <li key={j} className="flex gap-2">
                        <span className="text-accent">►</span>
                        <span className="text-sm text-muted-foreground">{exp}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications & Standards */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-bold mb-12 text-center">Standards & Compliance</h2>
            <div className="bg-secondary/5 border-2 border-accent p-12 rounded-lg">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display font-bold text-lg text-accent mb-4">Military Standards</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2"><span className="text-accent">✓</span> MIL-STD compliance</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> ITAR regulations</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> Defense contractor requirements</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> Security clearance ready</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-accent mb-4">Quality Standards</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex gap-2"><span className="text-accent">✓</span> ISO 9001 certified</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> AS9100 aerospace standard</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> Advanced testing protocols</li>
                    <li className="flex gap-2"><span className="text-accent">✓</span> Continuous improvement</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-secondary text-secondary-foreground">
          <div className="container text-center max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-bold mb-6">
              Explore Partnership Opportunities
            </h2>
            <p className="text-lg mb-8">
              Discover how Poseidon Defense Industries' capabilities can enhance your defense platform.
            </p>
            <Link href="/contact">
              <a>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-secondary">
                  Contact Our Team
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
