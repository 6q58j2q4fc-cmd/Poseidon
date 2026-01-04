import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Zap, Globe, Users, Cpu, Lightbulb, CheckCircle2, ArrowRight, Play, Award, Target, Rocket } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-naval-vessel.jpg"
            alt="Naval Defense Platform"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/40" />
        </div>
        
        <div className="container relative z-10 py-20">
          <div className="max-w-3xl">
            <div className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-accent/20 border border-accent/40 rounded-sm">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                <span className="text-xs font-semibold text-accent uppercase tracking-widest">Patent Pending Technology</span>
              </div>
              
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Sea Forge™<br />
                <span className="text-accent">Revolutionary AI</span><br />
                3D Printing Technology
              </h1>
              
              <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-2xl">
                Poseidon Defense Industries delivers advanced AI-driven manufacturing systems engineered for defense platforms. Stable, secure, and mission-critical solutions for sea, land, and aerospace operations.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <a>
                    <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold uppercase tracking-wider w-full sm:w-auto">
                      Explore Technology
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </a>
                </Link>
                <Link href="/about">
                  <a>
                    <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-secondary w-full sm:w-auto">
                      <Play className="mr-2 w-5 h-5" />
                      Learn More
                    </Button>
                  </a>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Strategic Impact</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Delivering measurable results that transform defense logistics and operational capability.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { metric: "<15 μm", label: "Precision Stability", detail: "Consistent accuracy in turbulent environments" },
              { metric: "95%", label: "Lead Time Reduction", detail: "From 90 days to 4.5 days average" },
              { metric: "514%", label: "3-Year ROI", detail: "Cumulative financial impact" },
              { metric: "$1.8B", label: "Annual Savings Potential", detail: "Navy maintenance cost reduction" }
            ].map((item, i) => (
              <Card key={i} className={`p-8 text-center card-enterprise animate-fade-in-up animation-delay-${i}00`}>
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

      {/* Core Capabilities */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Integrated Defense Systems Across All Domains
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Poseidon Defense Industries specializes in advanced manufacturing, AI-driven systems, and integrated solutions across maritime, terrestrial, and aerospace domains. Our proprietary Sea Forge™ technology delivers unprecedented capability to defense platforms worldwide.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  "Wire-fed additive manufacturing for naval applications",
                  "AI-driven wave motion prediction and compensation",
                  "Hybrid damping stabilization systems",
                  "No powder or gas hazards for safe shipboard operation"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              
              <Link href="/capabilities">
                <a>
                  <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                    View All Capabilities
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </Link>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Globe, title: "Maritime Systems", desc: "Naval platform integration" },
                { icon: Shield, title: "Land Operations", desc: "Ground-based solutions" },
                { icon: Zap, title: "Aerospace", desc: "Aerial & space platforms" },
                { icon: Cpu, title: "AI Systems", desc: "Autonomous operations" }
              ].map((item, i) => (
                <Card key={i} className="p-6 card-enterprise group">
                  <item.icon className="w-10 h-10 text-accent mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-display font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="section-padding bg-secondary text-secondary-foreground">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Award, title: "MIT Alumni", desc: "Advanced engineering expertise" },
                  { icon: Users, title: "Harvard Experts", desc: "Design thinking methodology" },
                  { icon: Target, title: "Defense Veterans", desc: "Decades of experience" },
                  { icon: Rocket, title: "Tech Innovators", desc: "Pioneering solutions" }
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-sm">
                    <item.icon className="w-10 h-10 text-accent mb-4" />
                    <h3 className="font-display font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-secondary-foreground/70">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                World-Class Leadership & Innovation
              </h2>
              <p className="text-lg text-secondary-foreground/90 mb-6">
                Led by certified design thinking experts and alumni from MIT and Harvard, our team brings decades of defense innovation experience. We combine academic excellence with practical defense industry knowledge to deliver breakthrough solutions.
              </p>
              <p className="text-lg text-secondary-foreground/90 mb-8">
                Our proprietary intellectual property portfolio covers advanced manufacturing, AI systems, and integrated defense solutions—protected by pending patents and developed through rigorous R&D processes.
              </p>
              <Link href="/about">
                <a>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    Meet Our Team
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Areas */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Strategic Innovation Areas</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive expertise spanning the full spectrum of defense technology innovation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Advanced Manufacturing",
                items: ["Additive systems", "Precision engineering", "Logistics optimization", "Material science"]
              },
              {
                title: "AI & Autonomous",
                items: ["Predictive analytics", "Real-time optimization", "Machine learning", "Decision support"]
              },
              {
                title: "Systems Integration",
                items: ["Multi-platform architecture", "Interoperability", "End-to-end design", "Readiness enhancement"]
              },
              {
                title: "Research & Development",
                items: ["Next-gen technologies", "Advanced materials", "Prototype development", "IP protection"]
              }
            ].map((area, i) => (
              <Card key={i} className="p-6 card-enterprise">
                <h3 className="font-display font-bold text-lg mb-4 text-accent">{area.title}</h3>
                <ul className="space-y-2">
                  {area.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* News Preview */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Latest News</h2>
              <p className="text-lg text-muted-foreground">Stay informed on our latest developments and announcements.</p>
            </div>
            <Link href="/newsroom">
              <a className="hidden md:flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all">
                View All News <ArrowRight className="w-4 h-4" />
              </a>
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                date: "January 2, 2025",
                title: "Poseidon Defense Industries Announces Sea Forge™ Technology Breakthrough",
                excerpt: "Revolutionary AI-driven 3D printing system achieves unprecedented stability in maritime environments."
              },
              {
                date: "December 15, 2024",
                title: "Strategic Partnership Expansion for Aerospace Applications",
                excerpt: "New collaboration extends Sea Forge™ capabilities to aerial and space-based defense platforms."
              },
              {
                date: "November 28, 2024",
                title: "Patent Filing Advances Proprietary Manufacturing Technology",
                excerpt: "Comprehensive intellectual property protection secured for core Sea Forge™ innovations."
              }
            ].map((news, i) => (
              <Card key={i} className="p-6 card-enterprise group">
                <span className="text-xs text-muted-foreground uppercase tracking-wider">{news.date}</span>
                <h3 className="font-display font-bold text-lg mt-2 mb-3 group-hover:text-accent transition-colors">{news.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{news.excerpt}</p>
                <Link href="/newsroom">
                  <a className="text-accent text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                    Read More <ArrowRight className="w-3 h-3" />
                  </a>
                </Link>
              </Card>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/newsroom">
              <a>
                <Button variant="outline">View All News</Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-secondary text-secondary-foreground">
        <div className="container text-center max-w-4xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Defense Capabilities?
          </h2>
          <p className="text-xl text-secondary-foreground/90 mb-10 max-w-2xl mx-auto">
            Contact Poseidon Defense Industries to explore how Sea Forge™ Revolutionary AI 3D Printing Technology can enhance your platform's operational readiness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <a>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold uppercase tracking-wider">
                  Request Information
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
            </Link>
            <Link href="/products">
              <a>
                <Button size="lg" variant="outline" className="border-2 border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                  View Products
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
