import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import { Link } from "wouter";

const pressReleases = [
  {
    date: "January 2, 2025",
    category: "Technology",
    title: "Poseidon Defense Industries Announces Sea Forge™ Technology Breakthrough",
    excerpt: "Revolutionary AI-driven 3D printing system achieves unprecedented stability in maritime environments, enabling on-demand manufacturing aboard naval vessels in turbulent sea conditions.",
    featured: true
  },
  {
    date: "December 15, 2024",
    category: "Partnership",
    title: "Strategic Partnership Expansion for Aerospace Applications",
    excerpt: "New collaboration extends Sea Forge™ capabilities to aerial and space-based defense platforms, marking significant expansion into aerospace manufacturing sector."
  },
  {
    date: "November 28, 2024",
    category: "Intellectual Property",
    title: "Patent Filing Advances Proprietary Manufacturing Technology",
    excerpt: "Comprehensive intellectual property protection secured for core Sea Forge™ innovations, including AI prediction algorithms and hybrid damping systems."
  },
  {
    date: "November 10, 2024",
    category: "Corporate",
    title: "Poseidon Defense Industries Expands Leadership Team",
    excerpt: "Company welcomes new executives with extensive defense industry experience to drive strategic growth and technology development initiatives."
  },
  {
    date: "October 22, 2024",
    category: "Technology",
    title: "Sea Forge™ System Achieves Key Performance Milestone",
    excerpt: "Testing demonstrates consistent sub-15 micrometer precision stability across varied sea state conditions, exceeding initial performance targets."
  },
  {
    date: "October 5, 2024",
    category: "Industry",
    title: "Company Participates in Defense Manufacturing Summit",
    excerpt: "Poseidon Defense Industries presents Sea Forge™ technology capabilities at premier industry conference, generating significant interest from defense contractors."
  }
];

export default function Newsroom() {
  const featuredNews = pressReleases.find(n => n.featured);
  const otherNews = pressReleases.filter(n => !n.featured);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-20 md:py-32">
        <div className="container">
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Newsroom</h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl">
            Stay informed on the latest developments, announcements, and achievements from Poseidon Defense Industries.
          </p>
        </div>
      </section>

      {/* Featured Story */}
      {featuredNews && (
        <section className="section-padding bg-background">
          <div className="container">
            <h2 className="font-display text-2xl font-bold mb-8">Featured Story</h2>
            <Card className="p-8 md:p-12 card-enterprise bg-muted/30">
              <div className="flex items-center gap-4 mb-4">
                <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {featuredNews.date}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/10 text-accent text-xs font-semibold rounded">
                  <Tag className="w-3 h-3" />
                  {featuredNews.category}
                </span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">{featuredNews.title}</h3>
              <p className="text-lg text-muted-foreground mb-6 max-w-3xl">{featuredNews.excerpt}</p>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Read Full Release
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>
          </div>
        </section>
      )}

      {/* Press Releases */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <h2 className="font-display text-2xl font-bold mb-8">Press Releases</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherNews.map((news, i) => (
              <Card key={i} className="p-6 card-enterprise group">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs text-muted-foreground">{news.date}</span>
                  <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-semibold rounded">
                    {news.category}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg mb-3 group-hover:text-accent transition-colors">
                  {news.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{news.excerpt}</p>
                <a href="#" className="text-accent text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  Read More <ArrowRight className="w-3 h-3" />
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="section-padding bg-background">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-6">Media Contact</h2>
          <p className="text-lg text-muted-foreground mb-8">
            For press inquiries, interview requests, or additional information about Poseidon Defense Industries, please contact our communications team.
          </p>
          <div className="bg-muted/30 border border-border p-8 rounded-sm">
            <p className="font-semibold mb-2">Media Relations</p>
            <p className="text-muted-foreground mb-4">Poseidon Defense Industries LLC</p>
            <p className="mb-2">
              <a href="mailto:media@PosDef.com" className="text-accent hover:underline">media@PosDef.com</a>
            </p>
            <p>
              <a href="tel:+18573860878" className="text-accent hover:underline">+1-857-386-0878</a>
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Stay Connected</h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-xl mx-auto">
            Subscribe to receive the latest news and updates from Poseidon Defense Industries.
          </p>
          <Link href="/contact">
            <a>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
