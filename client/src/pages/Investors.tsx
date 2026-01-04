import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Shield, Target, DollarSign } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";

const investmentHighlights = [
  {
    icon: TrendingUp,
    title: "Strong Growth Potential",
    description: "Revolutionary technology addressing critical defense market needs."
  },
  {
    icon: Shield,
    title: "Patent-Pending Technology",
    description: "Comprehensive intellectual property protection for core innovations."
  },
  {
    icon: Target,
    title: "Large Market Opportunity",
    description: "Addressing significant defense manufacturing challenges across multiple domains."
  },
  {
    icon: DollarSign,
    title: "Government Pipeline",
    description: "Active engagement with defense agencies through established contracting mechanisms."
  }
];

export default function Investors() {
  const handleDownload = () => {
    toast.info("Please contact support@PosDef.com for investor materials.");
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-[#0d1e36] overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Investors</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Investor Relations
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Poseidon Defense Industries represents a compelling opportunity in the defense technology sector.
            </p>
          </div>
        </div>
      </section>

      {/* Investment Thesis */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Opportunity</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">Investment Thesis</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Poseidon Defense Industries is positioned at the intersection of advanced manufacturing, artificial intelligence, and defense technology.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {investmentHighlights.map((item, i) => (
              <div key={i} className="bg-[#f8f9fa] p-8 text-center border-t-4 border-[#c9a227]">
                <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-7 h-7 text-[#c9a227]" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0a1628] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Market Opportunity */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Market</p>
              <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">Market Opportunity</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                The defense sector faces significant manufacturing and logistics challenges that create substantial market opportunities for innovative solutions.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our technology platform addresses needs across maritime, land-based, and aerospace applications, representing a significant total addressable market.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white border-l-4 border-[#c9a227]">
                  <span className="font-semibold text-[#0a1628]">Multi-Domain Applications</span>
                  <span className="text-[#c9a227] font-bold">Sea • Land • Air</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white border-l-4 border-[#c9a227]">
                  <span className="font-semibold text-[#0a1628]">Technology Status</span>
                  <span className="text-[#c9a227] font-bold">Patent Pending</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white border-l-4 border-[#c9a227]">
                  <span className="font-semibold text-[#0a1628]">Company Founded</span>
                  <span className="text-[#c9a227] font-bold">2025</span>
                </div>
              </div>
            </div>
            <div className="bg-[#0d1e36] p-10">
              <h3 className="font-display text-2xl font-bold text-[#c9a227] mb-8">Competitive Advantages</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Proprietary Technology</h4>
                    <p className="text-sm text-white/70">Patent-pending AI and advanced manufacturing systems</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Expert Leadership</h4>
                    <p className="text-sm text-white/70">MIT and Harvard alumni with defense industry expertise</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2" />
                  <div>
                    <h4 className="font-bold text-white mb-1">First-Mover Advantage</h4>
                    <p className="text-sm text-white/70">Innovative solutions for challenging operational environments</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2" />
                  <div>
                    <h4 className="font-bold text-white mb-1">Design Thinking Approach</h4>
                    <p className="text-sm text-white/70">Certified methodology for solving complex defense challenges</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investor Resources */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Resources</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">Investor Resources</h2>
            <p className="text-gray-600 mb-8">
              Access to detailed investor materials is available upon request for qualified investors.
            </p>
            <div className="bg-[#f8f9fa] p-8 border-t-4 border-[#c9a227]">
              <h3 className="font-display font-bold text-xl text-[#0a1628] mb-4">Available Materials</h3>
              <ul className="text-gray-600 space-y-2 mb-8">
                <li>• Company Overview Presentation</li>
                <li>• Technology Summary</li>
                <li>• Market Analysis</li>
                <li>• Leadership Team Profiles</li>
              </ul>
              <Button 
                onClick={handleDownload}
                className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm"
              >
                Request Investor Materials
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Governance */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Governance</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">Corporate Governance</h2>
          </div>
          <div className="bg-white p-8 border-l-4 border-[#c9a227]">
            <p className="text-gray-600 mb-6 leading-relaxed">
              Poseidon Defense Industries is committed to maintaining the highest standards of corporate governance, transparency, and ethical business practices. Our leadership team brings extensive experience in defense technology and corporate management.
            </p>
            <h3 className="font-display font-bold text-xl text-[#0a1628] mb-4">Key Governance Principles</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2" />
                <span>Transparent financial reporting and investor communications</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2" />
                <span>Robust intellectual property protection and management</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2" />
                <span>Compliance with all applicable defense industry regulations</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 bg-[#c9a227] rounded-full mt-2" />
                <span>Ethical business practices and responsible innovation</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0d1e36]">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">Interested in Investing?</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Contact our investor relations team to learn more about opportunities with Poseidon Defense Industries.
          </p>
          <Link href="/contact">
            <a>
              <Button size="lg" className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-10">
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
