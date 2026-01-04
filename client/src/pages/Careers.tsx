import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Briefcase, Clock, Users, Lightbulb, Shield, Zap } from "lucide-react";
import { Link } from "wouter";

const openPositions = [
  {
    title: "Senior AI/ML Engineer",
    department: "Engineering",
    location: "Lexington, KY",
    type: "Full-time",
    description: "Lead development of AI prediction algorithms for Sea Forge™ manufacturing systems."
  },
  {
    title: "Mechanical Systems Engineer",
    department: "Engineering",
    location: "Lexington, KY",
    type: "Full-time",
    description: "Design and optimize hybrid damping systems for maritime manufacturing applications."
  },
  {
    title: "Defense Program Manager",
    department: "Operations",
    location: "Lexington, KY",
    type: "Full-time",
    description: "Manage government contracts and defense program execution for Sea Forge™ deployments."
  },
  {
    title: "Materials Science Researcher",
    department: "R&D",
    location: "Lexington, KY",
    type: "Full-time",
    description: "Advance wire-fed additive manufacturing materials for defense applications."
  },
  {
    title: "Business Development Director",
    department: "Sales",
    location: "Remote / Lexington, KY",
    type: "Full-time",
    description: "Drive strategic partnerships with defense contractors and government agencies."
  },
  {
    title: "Quality Assurance Engineer",
    department: "Engineering",
    location: "Lexington, KY",
    type: "Full-time",
    description: "Ensure military-grade quality standards across all manufacturing processes."
  }
];

const benefits = [
  {
    icon: Shield,
    title: "Comprehensive Benefits",
    description: "Full medical, dental, and vision coverage for you and your family."
  },
  {
    icon: Zap,
    title: "Competitive Compensation",
    description: "Industry-leading salaries with performance bonuses and equity options."
  },
  {
    icon: Lightbulb,
    title: "Innovation Culture",
    description: "Work on cutting-edge technology that shapes the future of defense."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Collaborate with MIT and Harvard alumni and industry veterans."
  }
];

export default function Careers() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-20 md:py-32">
        <div className="container">
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Careers</h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl">
            Join Poseidon Defense Industries and help shape the future of defense manufacturing technology. We're building a team of exceptional innovators.
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Why Join Poseidon?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Be part of a mission-driven team developing revolutionary technology for national defense.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <Card key={i} className="p-6 card-enterprise text-center">
                <benefit.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-display font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold mb-6">Our Culture</h2>
              <p className="text-lg text-muted-foreground mb-6">
                At Poseidon Defense Industries, we foster an environment of innovation, collaboration, and excellence. Our team members are empowered to push boundaries and develop solutions that make a real difference in national security.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                We believe in investing in our people through continuous learning opportunities, mentorship programs, and exposure to cutting-edge research. Our leadership team, comprising MIT and Harvard alumni, is committed to developing the next generation of defense technology innovators.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span>Collaborative, mission-focused environment</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span>Direct impact on national defense capabilities</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span>Access to world-class expertise and resources</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span>Flexible work arrangements and work-life balance</span>
                </div>
              </div>
            </div>
            <div className="bg-secondary/5 border border-border p-8 rounded-sm">
              <h3 className="font-display text-2xl font-bold mb-6 text-accent">Our Values</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold mb-2">Innovation</h4>
                  <p className="text-sm text-muted-foreground">We push the boundaries of what's possible in defense technology.</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Excellence</h4>
                  <p className="text-sm text-muted-foreground">We hold ourselves to the highest standards in everything we do.</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Integrity</h4>
                  <p className="text-sm text-muted-foreground">We operate with transparency, honesty, and ethical responsibility.</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Service</h4>
                  <p className="text-sm text-muted-foreground">We are committed to supporting those who defend our nation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Open Positions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore current opportunities to join our growing team.
            </p>
          </div>
          
          <div className="space-y-6 max-w-4xl mx-auto">
            {openPositions.map((position, i) => (
              <Card key={i} className="p-6 card-enterprise group hover:border-accent transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-xl mb-2 group-hover:text-accent transition-colors">
                      {position.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">{position.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />
                        {position.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {position.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {position.type}
                      </span>
                    </div>
                  </div>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground whitespace-nowrap">
                    Apply Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Don't See the Right Fit?</h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-xl mx-auto">
            We're always looking for exceptional talent. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <Link href="/contact">
            <a>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Submit Your Resume
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
