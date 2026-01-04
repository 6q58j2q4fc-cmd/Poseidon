import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import { Link } from "wouter";

const pressReleases = [
  {
    date: "January 2025",
    category: "Company",
    title: "Poseidon Defense Industries Launches Operations",
    excerpt: "Poseidon Defense Industries announces the official launch of operations, bringing advanced AI and manufacturing technology to the defense industry."
  },
  {
    date: "January 2025",
    category: "Intellectual Property",
    title: "Sea Forge™ Technology Patent Application Filed",
    excerpt: "Comprehensive patent application filed covering proprietary technologies for defense applications across maritime, land, and aerospace domains."
  }
];

export default function Newsroom() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-[#0d1e36] overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Newsroom</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              News & Updates
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Stay informed about the latest developments from Poseidon Defense Industries.
            </p>
          </div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-[#0a1628] mb-12">Press Releases</h2>
            
            <div className="space-y-8">
              {pressReleases.map((release, index) => (
                <div key={index} className="bg-[#f8f9fa] p-8 border-l-4 border-[#c9a227]">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="inline-flex items-center gap-2 text-[#c9a227] text-sm">
                      <Calendar className="w-4 h-4" />
                      {release.date}
                    </span>
                    <span className="px-3 py-1 bg-[#0d1e36] text-white text-xs font-semibold uppercase tracking-wider">
                      {release.category}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0a1628] mb-3">{release.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{release.excerpt}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-gray-500 text-sm">More news coming soon as we continue to grow.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display text-3xl font-bold text-[#0a1628] mb-6">Media Contact</h2>
            <p className="text-gray-600 mb-8">
              For media inquiries, please contact our communications team.
            </p>
            <div className="bg-white p-8 border-t-4 border-[#c9a227]">
              <p className="font-display font-bold text-[#0a1628] mb-4">Media Relations</p>
              <p className="text-gray-600 mb-2">
                Email: <a href="mailto:support@PosDef.com" className="text-[#c9a227] hover:underline">support@PosDef.com</a>
              </p>
              <p className="text-gray-600">
                Phone: <a href="tel:+18573860878" className="text-[#c9a227] hover:underline">+1-857-386-0878</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0d1e36]">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-6">
            Stay Connected
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Contact us to learn more about Poseidon Defense Industries and Sea Forge™ technology.
          </p>
          <Link href="/contact">
            <a>
              <Button size="lg" className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-10">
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
