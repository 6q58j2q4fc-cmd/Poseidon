import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Award, Users, Target, Zap } from "lucide-react";
import { Link } from "wouter";

export default function About() {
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
              About Poseidon Defense Industries
            </h1>
            <p className="text-xl max-w-3xl">
              Leading innovation in advanced defense manufacturing and AI-driven systems for maritime, terrestrial, and aerospace platforms.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display text-4xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  Poseidon Defense Industries is committed to revolutionizing defense logistics and operational capability through cutting-edge manufacturing innovation and artificial intelligence.
                </p>
                <p className="text-lg text-muted-foreground mb-4">
                  Our Sea Forge™ Revolutionary AI 3D printing technology represents a paradigm shift in how defense platforms maintain readiness, reduce supply chain delays, and enhance mission success across sea, land, and aerospace domains.
                </p>
                <p className="text-lg text-muted-foreground">
                  We partner with government agencies and defense contractors to advance national security through strategic innovation and collaborative solutions.
                </p>
              </div>
              <div className="bg-muted p-12 rounded-lg border-2 border-accent">
                <h3 className="font-display text-2xl font-bold mb-6 text-accent">Core Values</h3>
                <ul className="space-y-4">
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">▪</span>
                    <span><strong>Innovation:</strong> Pioneering next-generation defense technologies</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">▪</span>
                    <span><strong>Reliability:</strong> Military-grade quality and performance standards</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">▪</span>
                    <span><strong>Partnership:</strong> Collaborative solutions with government and industry</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">▪</span>
                    <span><strong>Security:</strong> Protecting national interests through advanced capabilities</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 md:py-32 bg-muted/20">
          <div className="container">
            <h2 className="font-display text-4xl font-bold mb-16 text-center">Leadership Team</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {[
                {
                  icon: Award,
                  title: "MIT Alumni",
                  description: "Advanced degree holders from Massachusetts Institute of Technology"
                },
                {
                  icon: Users,
                  title: "Harvard Experts",
                  description: "Certified design thinking experts from Harvard University"
                },
                {
                  icon: Target,
                  title: "Defense Veterans",
                  description: "Decades of combined experience in defense innovation"
                },
                {
                  icon: Zap,
                  title: "Tech Innovators",
                  description: "Pioneers in AI, manufacturing, and systems integration"
                }
              ].map((item, i) => (
                <Card key={i} className="p-8 border-2 border-accent/20 hover:border-accent transition-colors">
                  <item.icon className="w-12 h-12 text-accent mb-4" />
                  <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Company Info Section */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container max-w-3xl">
            <h2 className="font-display text-4xl font-bold mb-12 text-center">Company Information</h2>
            <div className="bg-secondary/5 border-2 border-accent p-12 rounded-lg">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-lg text-accent mb-2">Legal Name</h3>
                  <p className="text-lg">Poseidon Defense Industries LLC</p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-accent mb-2">Headquarters</h3>
                  <p className="text-lg">
                    ATT: Poseidon Defense Industries LLC<br />
                    828 Lane Allen Road, Ste 219<br />
                    Lexington, KY 40504<br />
                    County: Fayette
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-accent mb-2">Contact</h3>
                  <p className="text-lg">
                    Email: support@PosDef.com<br />
                    Phone: +1-857-386-0878<br />
                    Website: PosDef.com
                  </p>
                </div>
                <div className="pt-6 border-t-2 border-accent/20">
                  <p className="text-sm text-muted-foreground italic">
                    Sea Forge™ Revolutionary AI 3D Printing Technology - Patent Pending
                  </p>
                </div>
              </div>
            </div>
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
