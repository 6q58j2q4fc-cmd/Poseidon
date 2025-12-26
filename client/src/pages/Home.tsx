import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Anchor, Zap, Shield, TrendingUp, Waves, Cpu } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Design Philosophy: Technical Precision + Naval Heritage
 * - Deep navy blues with cyan accents for technology
 * - Asymmetric layouts with diagonal dividers
 * - Wave patterns and maritime motifs throughout
 * - Data-driven storytelling with animated charts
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
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Anchor className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">AnchorPrint™</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#problem" className="text-sm hover:text-primary transition-colors">
              The Challenge
            </a>
            <a href="#solution" className="text-sm hover:text-primary transition-colors">
              Our Solution
            </a>
            <a href="#impact" className="text-sm hover:text-primary transition-colors">
              Impact
            </a>
            <a href="#contact" className="text-sm hover:text-primary transition-colors">
              Contact
            </a>
          </div>
          <Button size="sm" className="bg-primary hover:bg-primary/90">
            Learn More
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <div className="inline-block mb-4 px-3 py-1 rounded-full bg-accent/10 border border-accent/30">
                <span className="text-xs font-semibold text-accent">PATENT PENDING</span>
              </div>
              <h1 className="font-display text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Stable Additive Manufacturing at Sea
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Revolutionizing naval logistics with AnchorPrint™—the first wire-fed 3D printing system engineered for turbulent ocean environments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Discover the Technology
                </Button>
                <Button size="lg" variant="outline">
                  Watch Demo
                </Button>
              </div>
            </div>
            <div className={`relative h-96 md:h-full rounded-lg overflow-hidden transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
              <img
                src="/images/hero-naval-vessel.jpg"
                alt="Modern Naval Destroyer"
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

      {/* Problem Section */}
      <section id="problem" className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              The Challenge: Turbulent Seas and Logistics Delays
            </h2>
            <p className="text-lg text-muted-foreground">
              Navy vessels face $1.8 billion in annual maintenance costs, with critical part delays risking mission success. Traditional additive manufacturing requires powder and argon—unsafe at sea.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "90-Day Lead Times",
                description: "Traditional manufacturing delays compromise operational readiness",
              },
              {
                icon: Shield,
                title: "Safety Hazards",
                description: "Powder explosion risks and pressurized gas hazards in confined naval spaces",
              },
              {
                icon: Waves,
                title: "Ocean Instability",
                description: "Wave motion and ship movement make precision manufacturing impossible",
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

      {/* Solution Section */}
      <section id="solution" className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              AnchorPrint™ Solution
            </h2>
            <p className="text-lg text-muted-foreground">
              Wire-fed, open-air system with AI prediction and hybrid damping for &lt;15 μm stability
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <Cpu className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">AI Prediction Module</h3>
                  <p className="text-muted-foreground">
                    Buoy and satellite data feed AI for 15-second wave motion prediction, enabling real-time compensation
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <Zap className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">Hybrid Damping System</h3>
                  <p className="text-muted-foreground">
                    Active shock absorbers and triaxial actuators counteract pitch, roll, and yaw for perfect leveling
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20">
                    <Shield className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">No Powder, No Gas</h3>
                  <p className="text-muted-foreground">
                    Wire-fed design eliminates explosion and pressurization hazards—operational safety guaranteed
                  </p>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/images/anchorprint-system-hero.jpg"
                alt="AnchorPrint System"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/images/technology-circuit-pattern.jpg"
            alt="Tech pattern"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-10">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16">
            Transformative Impact
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                metric: "95%",
                label: "Lead Time Reduction",
                detail: "From 90 days to 4.5 days",
              },
              {
                metric: "514%",
                label: "ROI in 3 Years",
                detail: "Cumulative savings exceed $140M",
              },
              {
                metric: "<15 μm",
                label: "Stability",
                detail: "Precision printing in turbulent seas",
              },
            ].map((item, i) => (
              <Card key={i} className="p-8 border-border bg-background/50 backdrop-blur">
                <div className="text-4xl md:text-5xl font-display font-bold text-accent mb-2">
                  {item.metric}
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{item.label}</h3>
                <p className="text-muted-foreground text-sm">{item.detail}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
                Financial Impact & Future Vision
              </h2>

              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="font-display font-bold text-xl mb-2">Immediate Benefits</h3>
                  <p className="text-muted-foreground">
                    Reduce maintenance costs, accelerate part availability, eliminate supply chain delays, and improve mission readiness across the fleet.
                  </p>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl mb-2">Long-Term Vision</h3>
                  <p className="text-muted-foreground">
                    Expand from surface fleet to submarines, autonomous vessels, and aerospace applications—unlocking billions in savings across defense platforms.
                  </p>
                </div>
              </div>

              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Explore Partnership Opportunities
              </Button>
            </div>

            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/images/roi-visualization-bg.jpg"
                alt="ROI Growth"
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
            Partner with Poseidon Defense Industries
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Contact us for CRADA/OTA opportunities and explore how AnchorPrint™ can revolutionize your fleet's logistics.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              Contact Sales
            </Button>
            <Button size="lg" className="bg-white text-secondary hover:bg-white/90">
              Request Demo
            </Button>
          </div>

          <div className="mt-12 pt-12 border-t border-white/20">
            <p className="text-sm text-white/70">
              Email: dakotarea@anchorprint.com | Phone: 1-800-555-0199
            </p>
            <p className="text-xs text-white/50 mt-4">
              Patent Pending - Copyright © Poseidon Defense Industries 2025 All Rights Reserved
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
