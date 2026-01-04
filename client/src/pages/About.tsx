import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Users, Target, Lightbulb, Shield, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

const leadership = [
  {
    name: "Executive Leadership",
    role: "CEO & Founder",
    credentials: "MIT Alumni",
    description: "Decades of experience in defense technology innovation and advanced manufacturing systems."
  },
  {
    name: "Technology Leadership",
    role: "CTO",
    credentials: "Harvard Alumni",
    description: "Expert in AI systems, machine learning, and predictive analytics for defense applications."
  },
  {
    name: "Operations Leadership",
    role: "COO",
    credentials: "Defense Industry Veteran",
    description: "Extensive background in defense program management and government contracting."
  },
  {
    name: "Research Leadership",
    role: "VP of R&D",
    credentials: "MIT Alumni",
    description: "Pioneer in additive manufacturing and materials science for maritime applications."
  }
];

const milestones = [
  { year: "2022", event: "Company Founded", description: "Poseidon Defense Industries established with mission to revolutionize defense manufacturing." },
  { year: "2023", event: "Sea Forge™ Concept Validated", description: "Initial proof-of-concept demonstrates stable additive manufacturing in simulated maritime conditions." },
  { year: "2024", event: "Patent Filing", description: "Comprehensive patent application filed covering AI prediction and hybrid damping technologies." },
  { year: "2024", event: "Performance Milestone", description: "Sea Forge™ achieves sub-15 micrometer precision stability across varied sea states." },
  { year: "2025", event: "Market Expansion", description: "Strategic initiatives launched to extend technology to aerospace and land-based platforms." }
];

const values = [
  { icon: Shield, title: "Integrity", description: "We operate with the highest ethical standards in all our business dealings." },
  { icon: Target, title: "Excellence", description: "We pursue excellence in every aspect of our technology and operations." },
  { icon: Lightbulb, title: "Innovation", description: "We continuously push the boundaries of what's possible in defense technology." },
  { icon: Users, title: "Collaboration", description: "We work closely with our partners to deliver mission-critical solutions." }
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-naval-vessel.jpg"
            alt="Naval Defense Operations"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/60" />
        </div>
        <div className="container relative z-10 py-20">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">About Us</h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Poseidon Defense Industries is a pioneering defense technology company dedicated to advancing manufacturing capabilities for military platforms across sea, land, and aerospace domains.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-display text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6">
                To revolutionize defense manufacturing through innovative AI-driven technologies that enhance operational readiness, reduce logistics costs, and strengthen national security capabilities.
              </p>
              <p className="text-lg text-muted-foreground">
                We are committed to developing and deploying Sea Forge™ Revolutionary AI 3D Printing Technology that enables stable, safe, and precise additive manufacturing in the most challenging operational environments.
              </p>
            </div>
            <div>
              <h2 className="font-display text-4xl font-bold mb-6">Our Vision</h2>
              <p className="text-lg text-muted-foreground mb-6">
                To become the global leader in advanced manufacturing solutions for defense platforms, enabling real-time production capabilities that transform how military forces maintain operational superiority.
              </p>
              <p className="text-lg text-muted-foreground">
                We envision a future where critical components can be manufactured on-demand, anywhere in the world, eliminating supply chain vulnerabilities and ensuring mission success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold mb-6">Company Overview</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Founded by a team of MIT and Harvard alumni with deep expertise in defense technology, artificial intelligence, and advanced manufacturing, Poseidon Defense Industries represents the next generation of defense innovation.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our flagship technology, Sea Forge™ Revolutionary AI 3D Printing Technology, addresses one of the most significant challenges facing modern naval forces: the ability to manufacture critical components in operational environments where traditional manufacturing is impossible.
              </p>
              <div className="space-y-4">
                {[
                  "Proprietary AI prediction algorithms for wave motion compensation",
                  "Hybrid damping systems for sub-15 micrometer precision",
                  "Wire-fed additive manufacturing eliminating powder hazards",
                  "Comprehensive intellectual property protection"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-secondary text-secondary-foreground p-8 rounded-sm">
              <h3 className="font-display text-2xl font-bold mb-6">Company Facts</h3>
              <div className="space-y-6">
                <div>
                  <div className="text-3xl font-display font-bold text-accent">2022</div>
                  <div className="text-secondary-foreground/80">Year Founded</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-accent">Lexington, KY</div>
                  <div className="text-secondary-foreground/80">Headquarters</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-accent">Sea, Land, Aerospace</div>
                  <div className="text-secondary-foreground/80">Operational Domains</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-accent">Patent Pending</div>
                  <div className="text-secondary-foreground/80">IP Status</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at Poseidon Defense Industries.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <Card key={i} className="p-6 card-enterprise text-center">
                <value.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-display font-bold text-xl mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="section-padding bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Leadership Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              World-class expertise from leading institutions driving defense innovation.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, i) => (
              <Card key={i} className="p-6 card-enterprise">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Users className="w-10 h-10 text-secondary-foreground" />
                </div>
                <div className="text-center">
                  <h3 className="font-display font-bold text-lg mb-1">{leader.name}</h3>
                  <p className="text-accent font-semibold text-sm mb-1">{leader.role}</p>
                  <p className="text-xs text-muted-foreground mb-3">{leader.credentials}</p>
                  <p className="text-sm text-muted-foreground">{leader.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company History */}
      <section id="history" className="section-padding bg-background">
        <div className="container max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Company History</h2>
            <p className="text-lg text-muted-foreground">
              Key milestones in our journey to revolutionize defense manufacturing.
            </p>
          </div>
          <div className="space-y-8">
            {milestones.map((milestone, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-display font-bold text-sm">
                    {milestone.year}
                  </div>
                  {i < milestones.length - 1 && <div className="w-0.5 h-full bg-border mt-2" />}
                </div>
                <div className="pb-8">
                  <h3 className="font-display font-bold text-xl mb-2">{milestone.event}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-xl mx-auto">
            Partner with Poseidon Defense Industries to advance defense manufacturing capabilities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <a>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Contact Us
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
            </Link>
            <Link href="/careers">
              <a>
                <Button variant="outline" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                  View Careers
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
