import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Zap, Globe, Users, Cpu, Lightbulb, CheckCircle2, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

/**
 * Design Philosophy: Military Defense Authority
 * - Large, prominent Poseidon logo
 * - Military color scheme (navy, gold accents)
 * - Professional, authoritative tone
 * - Full-featured multi-page site
 * - All pages fully functional
 */

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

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
          <Link href="/contact">
            <a>
              <Button size="sm" className="bg-accent hover:bg-accent/90 text-secondary font-semibold">
                Inquire Now
              </Button>
            </a>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-secondary to-secondary/80 text-secondary-foreground py-32 md:py-48">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                <div className="inline-block mb-6 px-4 py-2 rounded-sm bg-accent/20 border-2 border-accent">
                  <span className="text-sm font-semibold text-accent">PROPRIETARY TECHNOLOGY - PATENT PENDING</span>
                </div>
                <h1 className="font-display text-6xl md:text-7xl font-bold mb-8 leading-tight">
                  Sea Forge™<br />
                  <span className="text-accent">Revolutionary AI</span><br />
                  3D Printing Technology
                </h1>
                <p className="text-xl text-secondary-foreground/90 mb-10 leading-relaxed max-w-xl">
                  Advanced AI-driven manufacturing systems engineered for defense platforms. Stable, secure, and mission-critical solutions for sea, land, and aerospace operations.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/products">
                    <a>
                      <Button size="lg" className="bg-accent hover:bg-accent/90 text-secondary font-semibold w-full sm:w-auto">
                        Explore Technology
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </a>
                  </Link>
                  <Link href="/contact">
                    <a>
                      <Button size="lg" variant="outline" className="border-2 border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary w-full sm:w-auto">
                        Partnership Opportunities
                      </Button>
                    </a>
                  </Link>
                </div>
              </div>
              <div className={`relative h-96 md:h-full rounded-sm overflow-hidden transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
                <img
                  src="/images/hero-naval-vessel.jpg"
                  alt="Naval Defense Platform"
                  className="w-full h-full object-cover rounded-sm shadow-2xl border-2 border-accent"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent rounded-sm" />
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container">
            <h2 className="font-display text-4xl font-bold mb-16 text-center">Strategic Impact</h2>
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
                  detail: "From 90 days to 4.5 days"
                },
                {
                  metric: "514%",
                  label: "3-Year ROI",
                  detail: "Cumulative financial impact"
                }
              ].map((item, i) => (
                <Card key={i} className="p-8 border-2 border-accent text-center hover:shadow-lg transition-shadow">
                  <div className="text-5xl font-display font-bold text-accent mb-3">
                    {item.metric}
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2">{item.label}</h3>
                  <p className="text-muted-foreground text-sm">{item.detail}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="py-20 md:py-32 bg-muted/20">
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
                  link: "/products"
                },
                {
                  icon: Shield,
                  title: "Land-Based Systems",
                  description: "Integrated defense systems for ground operations and tactical deployment",
                  link: "/products"
                },
                {
                  icon: Zap,
                  title: "Aerospace Platforms",
                  description: "Next-generation manufacturing for aerial and space-based defense applications",
                  link: "/products"
                },
              ].map((item, i) => (
                <Card key={i} className="p-8 border-2 border-accent/20 hover:border-accent transition-all hover:shadow-lg">
                  <item.icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="font-display font-bold text-xl mb-3">{item.title}</h3>
                  <p className="text-muted-foreground mb-6">{item.description}</p>
                  <Link href={item.link}>
                    <a className="text-accent font-semibold hover:text-accent/80 transition-colors flex items-center gap-2">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </a>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section className="py-20 md:py-32 bg-background relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Expert Leadership & Innovation
              </h2>
              <p className="text-lg text-muted-foreground">
                Led by certified design thinking experts and alumni from MIT and Harvard, our team brings decades of defense innovation in AI-driven 3D printing and advanced manufacturing systems.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Users,
                  title: "Elite Leadership",
                  description: "MIT and Harvard alumni with proven track records in defense technology and advanced manufacturing systems"
                },
                {
                  icon: Lightbulb,
                  title: "Design Thinking",
                  description: "Certified design thinking experts applying human-centered innovation to complex defense challenges"
                },
                {
                  icon: Cpu,
                  title: "Proprietary IP",
                  description: "Comprehensive intellectual property covering advanced manufacturing, AI systems, and integrated defense solutions"
                }
              ].map((item, i) => (
                <Card key={i} className="p-8 border-2 border-accent/20 hover:border-accent transition-colors">
                  <item.icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="font-display font-bold text-lg mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Strategic Innovation Areas */}
        <section className="py-20 md:py-32 bg-muted/20">
          <div className="container">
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
                    "Material science and composites",
                    "Quality assurance and testing"
                  ]
                },
                {
                  title: "AI & Autonomous Systems",
                  details: [
                    "Predictive analytics and modeling",
                    "Real-time system optimization",
                    "Machine learning algorithms",
                    "Decision support systems",
                    "Autonomous operation modes"
                  ]
                },
                {
                  title: "Systems Integration",
                  details: [
                    "Multi-platform system architecture",
                    "Sea, land, and aerospace integration",
                    "Operational readiness enhancement",
                    "Interoperability solutions",
                    "End-to-end system design"
                  ]
                },
                {
                  title: "Research & Development",
                  details: [
                    "Next-generation manufacturing technologies",
                    "Advanced materials research",
                    "System architecture innovation",
                    "Prototype development and validation",
                    "Patent development and IP protection"
                  ]
                }
              ].map((area, i) => (
                <Card key={i} className="p-8 border-2 border-accent/20 hover:border-accent transition-colors">
                  <h3 className="font-display font-bold text-2xl mb-6 text-accent">{area.title}</h3>
                  <ul className="space-y-3">
                    {area.details.map((detail, j) => (
                      <li key={j} className="flex gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Company Information Section */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-bold mb-12 text-center">Company Information</h2>
            <div className="bg-secondary/5 border-2 border-accent p-12 rounded-lg">
              <div className="space-y-8">
                <div>
                  <h3 className="font-display font-bold text-lg text-accent mb-3">Legal Entity</h3>
                  <p className="text-lg font-semibold">Poseidon Defense Industries LLC</p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-accent mb-3">Headquarters Address</h3>
                  <p className="text-lg leading-relaxed">
                    ATT: Poseidon Defense Industries LLC<br />
                    828 Lane Allen Road, Ste 219<br />
                    Lexington, KY 40504<br />
                    County: Fayette
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-accent mb-3">Contact Information</h3>
                  <p className="text-lg">
                    <strong>Email:</strong> support@PosDef.com<br />
                    <strong>Phone:</strong> +1-857-386-0878<br />
                    <strong>Website:</strong> PosDef.com
                  </p>
                </div>
                <div className="pt-6 border-t-2 border-accent/20">
                  <p className="text-sm text-accent font-semibold italic">
                    Sea Forge™ Revolutionary AI 3D Printing Technology - Patent Pending
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-32 bg-secondary text-secondary-foreground">
          <div className="container text-center max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Defense Capabilities?
            </h2>
            <p className="text-xl mb-10">
              Contact Poseidon Defense Industries to explore Sea Forge™ Revolutionary AI 3D Printing Technology for your platform.
            </p>
            <Link href="/contact">
              <a>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-secondary font-semibold">
                  Get in Touch
                  <ArrowRight className="ml-2 w-5 h-5" />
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
                <Link href="/capabilities"><a className="hover:text-accent transition-colors">Capabilities</a></Link>
                <Link href="/contact"><a className="hover:text-accent transition-colors">Contact</a></Link>
              </div>
            </div>
            <div className="text-5xl">🇺🇸</div>
          </div>
          <div className="border-t border-secondary-foreground/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary-foreground/60">
              <p>© 2025 Poseidon Defense Industries LLC. All Rights Reserved.</p>
              <p>Sea Forge™ Revolutionary AI 3D Printing Technology - Patent Pending</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
