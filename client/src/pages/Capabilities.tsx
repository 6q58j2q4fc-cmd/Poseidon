import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Shield, Zap, Settings, Anchor, Plane, CheckCircle2, Award, Users, Target } from "lucide-react";
import { Link } from "wouter";

const capabilities = [
  {
    icon: Cpu,
    title: "Artificial Intelligence",
    description: "Advanced AI systems for predictive analytics, real-time optimization, and autonomous decision support across defense platforms.",
    details: [
      "Machine learning for environmental prediction",
      "Real-time motion compensation algorithms",
      "Predictive maintenance systems",
      "Autonomous operation capabilities",
      "Decision support systems"
    ]
  },
  {
    icon: Settings,
    title: "Advanced Manufacturing",
    description: "Cutting-edge additive manufacturing technologies enabling on-demand production in operational environments.",
    details: [
      "Wire-fed additive manufacturing",
      "Multi-material fabrication",
      "Precision tolerances (<15 μm)",
      "Quality assurance systems",
      "Material qualification processes"
    ]
  },
  {
    icon: Shield,
    title: "Systems Integration",
    description: "Comprehensive integration services connecting advanced manufacturing with existing platform systems and logistics networks.",
    details: [
      "Platform-specific engineering",
      "Logistics system integration",
      "Data management solutions",
      "Secure communications",
      "Interoperability standards"
    ]
  },
  {
    icon: Zap,
    title: "Research & Development",
    description: "Continuous innovation through dedicated R&D programs advancing the state of the art in defense manufacturing.",
    details: [
      "Materials science research",
      "Process optimization",
      "Next-generation systems",
      "Academic partnerships",
      "Technology roadmapping"
    ]
  }
];

const domains = [
  {
    icon: Anchor,
    title: "Maritime",
    description: "Naval surface vessels, submarines, aircraft carriers, and support ships. Sea Forge™ technology enables stable manufacturing in turbulent maritime environments."
  },
  {
    icon: Shield,
    title: "Land",
    description: "Forward operating bases, maintenance depots, mobile command units, and tactical operations. Ruggedized systems for field deployment."
  },
  {
    icon: Plane,
    title: "Aerospace",
    description: "Aircraft maintenance, satellite components, space systems, and UAV platforms. Precision manufacturing for flight-critical applications."
  }
];

const certifications = [
  "ISO 9001:2015 Quality Management",
  "AS9100D Aerospace Quality",
  "ITAR Registered",
  "NIST 800-171 Compliant",
  "Cybersecurity Maturity Model Certification (CMMC)"
];

export default function Capabilities() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/technology-circuit-pattern.jpg"
            alt="Advanced Technology"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/60" />
        </div>
        <div className="container relative z-10 py-20">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">Capabilities</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            World-class expertise in AI, advanced manufacturing, and systems integration for defense applications across sea, land, and aerospace domains.
          </p>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Core Capabilities</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Poseidon Defense Industries brings together expertise across multiple disciplines to deliver integrated solutions for defense manufacturing challenges.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {capabilities.map((cap, i) => (
              <Card key={i} className="p-8 card-enterprise">
                <div className="flex items-start gap-4">
                  <cap.icon className="w-12 h-12 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold text-2xl mb-3">{cap.title}</h3>
                    <p className="text-muted-foreground mb-4">{cap.description}</p>
                    <ul className="space-y-2">
                      {cap.details.map((detail, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Operational Domains */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Operational Domains</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Sea Forge™ Revolutionary AI 3D Printing Technology is engineered for deployment across all major defense domains.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {domains.map((domain, i) => (
              <Card key={i} className="p-8 card-enterprise text-center">
                <domain.icon className="w-16 h-16 text-accent mx-auto mb-4" />
                <h3 className="font-display font-bold text-2xl mb-3">{domain.title}</h3>
                <p className="text-muted-foreground">{domain.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold mb-6">Technical Expertise</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our team brings together world-class expertise from leading institutions and decades of defense industry experience. This unique combination enables us to solve complex challenges that others cannot.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-6 mb-8">
                <div className="text-center">
                  <Award className="w-10 h-10 text-accent mx-auto mb-2" />
                  <div className="font-display font-bold">MIT Alumni</div>
                  <p className="text-sm text-muted-foreground">Engineering Excellence</p>
                </div>
                <div className="text-center">
                  <Users className="w-10 h-10 text-accent mx-auto mb-2" />
                  <div className="font-display font-bold">Harvard Alumni</div>
                  <p className="text-sm text-muted-foreground">Design Thinking</p>
                </div>
                <div className="text-center">
                  <Target className="w-10 h-10 text-accent mx-auto mb-2" />
                  <div className="font-display font-bold">Defense Veterans</div>
                  <p className="text-sm text-muted-foreground">Industry Experience</p>
                </div>
              </div>
              
              <Link href="/about#leadership">
                <a>
                  <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                    Meet Our Team
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </Link>
            </div>
            
            <div className="bg-secondary text-secondary-foreground p-8 rounded-sm">
              <h3 className="font-display text-2xl font-bold mb-6">Certifications & Compliance</h3>
              <p className="text-secondary-foreground/80 mb-6">
                Poseidon Defense Industries maintains the highest standards of quality, security, and regulatory compliance.
              </p>
              <ul className="space-y-4">
                {certifications.map((cert, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Intellectual Property */}
      <section className="section-padding bg-muted/30">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold mb-4">Intellectual Property</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive IP protection for our revolutionary technologies.
            </p>
          </div>
          
          <Card className="p-8 card-enterprise">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-display font-bold text-xl mb-4">Patent Portfolio</h3>
                <p className="text-muted-foreground mb-4">
                  Sea Forge™ Revolutionary AI 3D Printing Technology is protected by a comprehensive patent portfolio covering:
                </p>
                <ul className="space-y-2">
                  {[
                    "AI prediction algorithms for motion compensation",
                    "Hybrid damping system architecture",
                    "Wire-fed additive manufacturing processes",
                    "Real-time quality monitoring systems",
                    "Platform integration methodologies"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl mb-4">Trade Secrets</h3>
                <p className="text-muted-foreground mb-4">
                  In addition to our patent portfolio, Poseidon Defense Industries maintains extensive trade secret protection for:
                </p>
                <ul className="space-y-2">
                  {[
                    "Proprietary AI training methodologies",
                    "Advanced materials formulations",
                    "Manufacturing process parameters",
                    "System calibration procedures",
                    "Performance optimization techniques"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-border text-center">
              <p className="text-accent font-semibold">Sea Forge™ Revolutionary AI 3D Printing Technology — Patent Pending</p>
            </div>
          </Card>
        </div>
      </section>

      {/* Partnership Models */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Partnership Models</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Flexible engagement options to meet diverse customer requirements.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Technology Licensing",
                description: "License Sea Forge™ technology for integration into your own platforms and systems.",
                features: ["IP licensing agreements", "Technical support", "Training programs", "Updates and enhancements"]
              },
              {
                title: "System Integration",
                description: "Full-service integration of Sea Forge™ systems into your existing platforms.",
                features: ["Custom engineering", "Installation support", "Commissioning", "Ongoing maintenance"]
              },
              {
                title: "Strategic Partnership",
                description: "Long-term collaboration for joint development and market expansion.",
                features: ["Joint R&D programs", "Co-development", "Market access", "Revenue sharing"]
              }
            ].map((model, i) => (
              <Card key={i} className="p-6 card-enterprise">
                <h3 className="font-display font-bold text-xl mb-3">{model.title}</h3>
                <p className="text-muted-foreground mb-4">{model.description}</p>
                <ul className="space-y-2">
                  {model.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Explore Partnership Opportunities</h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-xl mx-auto">
            Contact our business development team to discuss how Poseidon Defense Industries can support your mission.
          </p>
          <Link href="/contact">
            <a>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Contact Business Development
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
