import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Shield, Cpu, Anchor, Download, FileText } from "lucide-react";

export default function Products() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-[#0d1e36] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/technology-circuit-pattern.jpg')] bg-cover bg-center" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Our Products</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Advanced Defense Solutions
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Proprietary technology platforms engineered for the most demanding defense applications.
            </p>
          </div>
        </div>
      </section>

      {/* Sea Forge Product */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#c9a227]/10 border border-[#c9a227]/30 rounded-sm px-4 py-2 mb-6">
                <span className="w-2 h-2 bg-[#c9a227] rounded-full" />
                <span className="text-[#c9a227] text-sm font-medium">Patent Pending</span>
              </div>
              
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0a1628] mb-6">
                Sea Forge™
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Sea Forge™ represents a breakthrough in advanced manufacturing technology for defense applications. Our proprietary system enables manufacturing capabilities in operational environments where traditional methods are not feasible.
              </p>

              <div className="space-y-4 mb-10">
                {[
                  "AI-driven systems for enhanced precision",
                  "Designed for demanding operational environments",
                  "Reduces logistics dependencies significantly",
                  "Enhances operational readiness and sustainability",
                  "Multi-platform integration capability"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#c9a227] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/contact">
                  <a>
                    <Button className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-8">
                      Request Information
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </a>
                </Link>
                <a href="/documents/Poseidon_Defense_Industries_Capability_Statement.pdf" download>
                  <Button variant="outline" className="border-[#0d1e36] text-[#0d1e36] hover:bg-[#0d1e36] hover:text-white font-semibold uppercase tracking-wider text-sm px-8">
                    <Download className="mr-2 w-4 h-4" />
                    Capability Statement
                  </Button>
                </a>
              </div>
            </div>

            <div className="relative">
              <img
                src="/images/anchorprint-system-hero.jpg"
                alt="Sea Forge Technology"
                className="w-full rounded shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#0d1e36] text-white px-8 py-6">
                <p className="font-display font-bold text-xl text-[#c9a227]">Sea Forge™</p>
                <p className="text-sm text-white/70">Revolutionary Technology</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Pillars */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Technology</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">
              Core Technology Pillars
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our technology platform is built on proprietary innovations that enable unprecedented capabilities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border-t-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Cpu className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">Artificial Intelligence</h3>
              <p className="text-gray-600 leading-relaxed">
                Proprietary AI systems that enable advanced prediction and real-time optimization for enhanced performance and precision.
              </p>
            </div>

            <div className="bg-white p-8 border-t-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">Advanced Manufacturing</h3>
              <p className="text-gray-600 leading-relaxed">
                Next-generation manufacturing processes designed for defense-grade quality and reliability in operational environments.
              </p>
            </div>

            <div className="bg-white p-8 border-t-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Anchor className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">Platform Integration</h3>
              <p className="text-gray-600 leading-relaxed">
                Engineered for seamless integration across maritime, land, and aerospace platforms with minimal modification requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Applications */}
      <section className="py-24 bg-[#0d1e36]">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Applications</p>
            <h2 className="font-display text-4xl font-bold text-white mb-6">
              Defense Applications
            </h2>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              Sea Forge™ technology is designed for deployment across multiple defense domains.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-8">
              <h3 className="font-display text-xl font-bold text-white mb-4">Maritime</h3>
              <p className="text-white/60 leading-relaxed mb-4">
                Surface vessels, submarines, and naval support platforms requiring advanced manufacturing capabilities at sea.
              </p>
              <ul className="space-y-2 text-sm text-white/50">
                <li>• Surface combatants</li>
                <li>• Submarine platforms</li>
                <li>• Support vessels</li>
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 p-8">
              <h3 className="font-display text-xl font-bold text-white mb-4">Land</h3>
              <p className="text-white/60 leading-relaxed mb-4">
                Forward operating bases and mobile units requiring on-demand manufacturing capabilities.
              </p>
              <ul className="space-y-2 text-sm text-white/50">
                <li>• Forward operating bases</li>
                <li>• Mobile command units</li>
                <li>• Expeditionary forces</li>
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 p-8">
              <h3 className="font-display text-xl font-bold text-white mb-4">Aerospace</h3>
              <p className="text-white/60 leading-relaxed mb-4">
                Aviation and space-based applications requiring precision manufacturing in challenging environments.
              </p>
              <ul className="space-y-2 text-sm text-white/50">
                <li>• Aircraft maintenance</li>
                <li>• Space systems</li>
                <li>• Unmanned platforms</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Government Contracting Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#f8f9fa] p-10 border-l-4 border-[#c9a227]">
              <div className="flex items-start gap-6">
                <div className="w-16 h-16 bg-[#0d1e36] rounded flex items-center justify-center flex-shrink-0">
                  <FileText className="w-8 h-8 text-[#c9a227]" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-2xl font-bold text-[#0a1628] mb-3">Government Contracting Officers</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Download our official capability statement for procurement documentation and contract evaluation purposes.
                  </p>
                  <a href="/documents/Poseidon_Defense_Industries_Capability_Statement.pdf" download>
                    <Button className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-8">
                      <Download className="mr-2 w-4 h-4" />
                      Download Capability Statement (PDF)
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#c9a227]">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0a1628] mb-4">
                Interested in Sea Forge™ Technology?
              </h2>
              <p className="text-[#0a1628]/80 text-lg">
                Contact our team to discuss how our solutions can support your mission requirements.
              </p>
            </div>
            <Link href="/contact">
              <a>
                <Button size="lg" className="bg-[#0a1628] hover:bg-[#0d1e36] text-white font-semibold uppercase tracking-wider text-sm px-10 py-6 whitespace-nowrap">
                  Request Information
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
