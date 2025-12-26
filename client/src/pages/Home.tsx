import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Zap, Globe, Users, Cpu, Lightbulb } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Design Philosophy: Technical Precision + Naval Heritage
 * Strategic positioning for defense/military buyers
 * - Emphasize broad capabilities across sea, land, aerospace
 * - Highlight MIT/Harvard alumni expertise
 * - Signal advanced IP without revealing trade secrets
 * - Focus on government and B2B partnerships
 */

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <img
              src="/images/sea-forge-logo.jpg"
              alt="Sea Forge"
              className="w-8 h-8 rounded"
            />
            <div>
              <div className="text-xs font-semibold text-muted-foreground">POSEIDON</div>
              <span className="font-display font-bold text-lg">Defense Industries</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#capabilities" className="text-sm hover:text-primary transition-colors">
              Capabilities
            </a>
            <a href="#expertise" className="text-sm hover:text-primary transition-colors">
              Expertise
            </a>
            <a href="#innovation" className="text-sm hover:text-primary transition-colors">
              Innovation
            </a>
            <a href="#contact" className="text-sm hover:text-primary transition-colors">
              Contact
            </a>
          </div>
          <Button size="sm" className="bg-primary hover:bg-primary/90">
            Inquire Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <div className="inline-block mb-4 px-3 py-1 rounded-full bg-accent/10 border border-accent/30">
                <span className="text-xs font-semibold text-accent">PROPRIETARY TECHNOLOGY</span>
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Sea Forge™: Revolutionary AI 3D Printing Technology
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Advanced AI-driven 3D printing and manufacturing systems engineered for sea, land, and aerospace platforms. Poseidon Defense Industries delivers cutting-edge solutions that redefine defense logistics and operational capability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Explore Our Technology
                </Button>
                <Button size="lg" variant="outline">
                  Partnership Opportunities
                </Button>
              </div>
            </div>
            <div className={`relative h-96 md:h-full rounded-lg overflow-hidden transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
              <img
                src="/images/hero-naval-vessel.jpg"
                alt="Naval Defense Platform"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent rounded-lg" />
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <svg
          className="absolute bottom-0 left-0 w-full h-24 text-background"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* Core Capabilities Section */}
      <section id="capabilities" className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Integrated Defense Systems
            </h2>
            <p className="text-lg text-muted-foreground">
              Poseidon Defense Industries specializes in advanced manufacturing, AI-driven systems, and integrated solutions across maritime, terrestrial, and aerospace domains.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: "Sea & Maritime Systems",
                description: "Advanced manufacturing and logistics solutions for naval platforms and maritime operations",
              },
              {
                icon: Shield,
                title: "Land-Based Systems",
                description: "Integrated defense systems for ground operations and tactical deployment",
              },
              {
                icon: Zap,
                title: "Aerospace Platforms",
                description: "Next-generation manufacturing for aerial and space-based defense applications",
              },
            ].map((item, i) => (
              <Card key={i} className="p-8 border-border hover:shadow-lg transition-shadow">
                <item.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="font-display font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Sea Forge™: Revolutionary AI 3D Printing Technology
            </h2>
            <p className="text-lg text-muted-foreground">
              Led by certified design thinking experts and alumni from MIT and Harvard, our team brings decades of defense innovation in AI-driven 3D printing and advanced manufacturing systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">Elite Leadership</h3>
                  <p className="text-muted-foreground">
                    MIT and Harvard alumni with proven track records in defense technology and advanced manufacturing systems
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <Lightbulb className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">Design Thinking Methodology</h3>
                  <p className="text-muted-foreground">
                    Certified design thinking experts applying human-centered innovation to complex defense challenges
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <Cpu className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">Proprietary IP Portfolio</h3>
                  <p className="text-muted-foreground">
                    Comprehensive intellectual property covering advanced manufacturing, AI systems, and integrated defense solutions
                  </p>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/images/technology-circuit-pattern.jpg"
                alt="Advanced Technology"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Areas Section */}
      <section id="innovation" className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/wave-pattern-abstract.jpg"
            alt="Innovation pattern"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-10">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16">
            Strategic Innovation Areas
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Advanced Manufacturing",
                details: [
                  "Additive and subtractive systems",
                  "Precision engineering for defense applications",
                  "Logistics optimization",
                ],
              },
              {
                title: "AI & Autonomous Systems",
                details: [
                  "Predictive analytics and modeling",
                  "Real-time system optimization",
                  "Decision support systems",
                ],
              },
              {
                title: "Integrated Defense Solutions",
                details: [
                  "Multi-platform system integration",
                  "Operational readiness enhancement",
                  "Supply chain innovation",
                ],
              },
              {
                title: "Research & Development",
                details: [
                  "Next-generation manufacturing technologies",
                  "Advanced materials and composites",
                  "System architecture innovation",
                ],
              },
            ].map((item, i) => (
              <Card key={i} className="p-8 border-border bg-background/50 backdrop-blur">
                <h3 className="font-display font-bold text-xl mb-4">{item.title}</h3>
                <ul className="space-y-2">
                  {item.details.map((detail, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
                Why Poseidon Defense Industries
              </h2>

              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">Proven Expertise</h3>
                  <p className="text-muted-foreground">
                    Decades of combined experience in defense innovation, advanced manufacturing, and systems integration across military domains.
                  </p>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl mb-2">Strategic IP</h3>
                  <p className="text-muted-foreground">
                    Proprietary technologies and methodologies that provide competitive advantage in defense applications and operational readiness.
                  </p>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl mb-2">Partnership Focus</h3>
                  <p className="text-muted-foreground">
                    Committed to collaborative solutions with government agencies and defense contractors to advance national security capabilities.
                  </p>
                </div>
              </div>

              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Explore Partnership Options
              </Button>
            </div>

            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/images/roi-visualization-bg.jpg"
                alt="Strategic Value"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 md:py-32 bg-gradient-to-br from-secondary to-primary/20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/wave-pattern-abstract.jpg"
            alt="Wave pattern"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Sea Forge™: Revolutionary AI 3D Printing Technology
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Poseidon Defense Industries seeks partnerships with government agencies and defense contractors to advance next-generation defense capabilities through Sea Forge™ Revolutionary AI 3D Printing Technology and integrated solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Government Inquiries
            </Button>
            <Button size="lg" className="bg-white text-secondary hover:bg-white/90">
              B2B Partnership
            </Button>
          </div>

          <div className="mt-12 pt-12 border-t border-white/20">
            <p className="text-sm text-white/70">
              Email: partnerships@poseidondefense.com | Phone: 1-800-555-0199
            </p>
            <p className="text-xs text-white/50 mt-4">
              Sea Forge™ Revolutionary AI 3D Printing Technology - Patent Pending | Copyright © Poseidon Defense Industries 2025 All Rights Reserved
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
