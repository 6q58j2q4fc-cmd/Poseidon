import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Shield, Target, DollarSign, FileText, Calendar, Download } from "lucide-react";
import { Link } from "wouter";

const investmentHighlights = [
  {
    icon: TrendingUp,
    title: "514% Projected 3-Year ROI",
    description: "Strong financial returns driven by revolutionary technology and growing defense market demand."
  },
  {
    icon: Shield,
    title: "Patent-Pending Technology",
    description: "Comprehensive intellectual property protection for Sea Forge™ core innovations."
  },
  {
    icon: Target,
    title: "$1.8B Market Opportunity",
    description: "Addressing critical Navy maintenance cost challenges with proven technology solutions."
  },
  {
    icon: DollarSign,
    title: "Government Contract Pipeline",
    description: "Active engagement with defense agencies through CRADA and OTA mechanisms."
  }
];

const financialDocuments = [
  { title: "Investor Presentation Q4 2024", date: "December 2024", type: "PDF" },
  { title: "Company Overview", date: "November 2024", type: "PDF" },
  { title: "Technology White Paper", date: "October 2024", type: "PDF" },
  { title: "Market Analysis Report", date: "September 2024", type: "PDF" }
];

export default function Investors() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-20 md:py-32">
        <div className="container">
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Investor Relations</h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl">
            Poseidon Defense Industries represents a compelling investment opportunity in the rapidly growing defense technology sector.
          </p>
        </div>
      </section>

      {/* Investment Thesis */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Investment Thesis</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Poseidon Defense Industries is positioned at the intersection of advanced manufacturing, artificial intelligence, and defense technology—three sectors experiencing unprecedented growth and government investment.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {investmentHighlights.map((item, i) => (
              <Card key={i} className="p-6 card-enterprise text-center">
                <item.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold mb-6">Market Opportunity</h2>
              <p className="text-lg text-muted-foreground mb-6">
                The U.S. Navy alone faces $1.8 billion in annual maintenance costs, with critical part delays threatening mission readiness. Sea Forge™ technology directly addresses this challenge by enabling on-demand manufacturing at sea.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Beyond maritime applications, our technology platform extends to land-based military operations and aerospace systems, representing a total addressable market exceeding $10 billion annually.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-background border border-border rounded-sm">
                  <span className="font-semibold">Navy Maintenance Market</span>
                  <span className="text-accent font-bold">$1.8B/year</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-background border border-border rounded-sm">
                  <span className="font-semibold">Lead Time Reduction</span>
                  <span className="text-accent font-bold">95%</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-background border border-border rounded-sm">
                  <span className="font-semibold">Projected 3-Year ROI</span>
                  <span className="text-accent font-bold">514%</span>
                </div>
              </div>
            </div>
            <div className="bg-secondary text-secondary-foreground p-8 rounded-sm">
              <h3 className="font-display text-2xl font-bold mb-6">Competitive Advantages</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <div>
                    <h4 className="font-bold mb-1">Proprietary Technology</h4>
                    <p className="text-sm text-secondary-foreground/80">Patent-pending AI prediction and hybrid damping systems</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <div>
                    <h4 className="font-bold mb-1">Expert Leadership</h4>
                    <p className="text-sm text-secondary-foreground/80">MIT and Harvard alumni with defense industry expertise</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <div>
                    <h4 className="font-bold mb-1">First-Mover Advantage</h4>
                    <p className="text-sm text-secondary-foreground/80">Only stable additive manufacturing solution for maritime environments</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <div>
                    <h4 className="font-bold mb-1">Safety Compliance</h4>
                    <p className="text-sm text-secondary-foreground/80">Wire-fed system eliminates powder and gas hazards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Documents */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Investor Resources</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Access key documents and presentations for qualified investors.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {financialDocuments.map((doc, i) => (
              <Card key={i} className="p-6 card-enterprise group hover:border-accent transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <FileText className="w-8 h-8 text-accent flex-shrink-0" />
                    <div>
                      <h3 className="font-display font-bold mb-1 group-hover:text-accent transition-colors">
                        {doc.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {doc.date}
                        <span className="px-2 py-0.5 bg-muted rounded">{doc.type}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-accent">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground mb-4">
              Access to detailed financial documents requires investor verification.
            </p>
            <Link href="/contact">
              <a>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  Request Investor Access
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="section-padding bg-muted/30">
        <div className="container max-w-4xl mx-auto">
          <h2 className="font-display text-4xl font-bold mb-8 text-center">Corporate Governance</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-6">
              Poseidon Defense Industries is committed to maintaining the highest standards of corporate governance, transparency, and ethical business practices. Our leadership team brings decades of experience in defense technology, manufacturing, and corporate management.
            </p>
            <p className="text-muted-foreground mb-6">
              We operate with a clear focus on creating long-term value for our stakeholders while maintaining our commitment to national security and responsible innovation. Our governance framework ensures accountability, risk management, and strategic alignment across all operations.
            </p>
            <div className="bg-background border border-border p-8 rounded-sm mt-8">
              <h3 className="font-display text-xl font-bold mb-4">Key Governance Principles</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <span>Transparent financial reporting and investor communications</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <span>Robust intellectual property protection and management</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <span>Compliance with all applicable defense industry regulations</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2" />
                  <span>Ethical business practices and responsible innovation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Interested in Investing?</h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-xl mx-auto">
            Contact our investor relations team to learn more about investment opportunities with Poseidon Defense Industries.
          </p>
          <Link href="/contact">
            <a>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Contact Investor Relations
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
