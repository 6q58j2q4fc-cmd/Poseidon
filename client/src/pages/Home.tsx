import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Shield, Cpu, Globe, ArrowRight, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-[#0d1e36] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-naval-vessel.jpg"
            alt="Naval Operations"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628] via-[#0a1628]/90 to-transparent" />
        </div>

        {/* Content */}
        <div className="container relative z-10 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#c9a227]/20 border border-[#c9a227]/30 rounded-sm px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-[#c9a227] rounded-full animate-pulse" />
              <span className="text-[#c9a227] text-sm font-medium tracking-wide">Patent Pending Technology</span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1]">
              Sea Forge™
              <span className="block text-[#c9a227] mt-2">Next-Generation</span>
              <span className="block text-white/90">Defense Manufacturing</span>
            </h1>

            <p className="text-xl text-white/70 mb-10 leading-relaxed max-w-2xl">
              Poseidon Defense Industries delivers advanced manufacturing solutions engineered for the most demanding defense environments. Our proprietary systems enable unprecedented operational capabilities.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/capabilities">
                <a>
                  <Button size="lg" className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-8 py-6">
                    Explore Capabilities
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </Link>
              <Link href="/contact">
                <a>
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 font-semibold uppercase tracking-wider text-sm px-8 py-6">
                    Contact Us
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Why Poseidon</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0a1628] mb-6">
              Advancing Defense Readiness
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We combine cutting-edge technology with deep defense expertise to deliver solutions that enhance operational capability and mission success.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-[#f8f9fa] p-8 border-t-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">Defense-Grade Systems</h3>
              <p className="text-gray-600 leading-relaxed">
                Purpose-built solutions designed to meet the rigorous demands of military and defense applications across all operational domains.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#f8f9fa] p-8 border-t-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Cpu className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">AI-Driven Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                Proprietary artificial intelligence systems that enable advanced capabilities and operational efficiencies previously unattainable.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#f8f9fa] p-8 border-t-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">Multi-Domain Capability</h3>
              <p className="text-gray-600 leading-relaxed">
                Scalable solutions engineered for maritime, land, and aerospace platforms with seamless integration capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sea Forge Section */}
      <section className="py-24 bg-[#0d1e36]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Flagship Technology</p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
                Sea Forge™
              </h2>
              <p className="text-lg text-white/70 mb-8 leading-relaxed">
                Our patent-pending Sea Forge™ technology represents a breakthrough in advanced manufacturing for defense applications. Developed by our team of MIT and Harvard alumni, Sea Forge™ enables capabilities that transform operational readiness.
              </p>

              <ul className="space-y-4 mb-10">
                {[
                  "Revolutionary AI-driven manufacturing systems",
                  "Engineered for demanding operational environments",
                  "Significant reduction in logistics dependencies",
                  "Enhanced mission readiness and sustainability"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#c9a227] flex-shrink-0 mt-0.5" />
                    <span className="text-white/80">{item}</span>
                  </li>
                ))}
              </ul>

              <Link href="/products">
                <a>
                  <Button className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-8">
                    Learn More
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </Link>
            </div>

            <div className="relative">
              <img
                src="/images/anchorprint-system-hero.jpg"
                alt="Sea Forge Technology"
                className="w-full rounded shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#c9a227] text-[#0a1628] px-6 py-4">
                <p className="font-display font-bold text-lg">Patent Pending</p>
                <p className="text-sm opacity-80">Revolutionary Technology</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Our Focus</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#0a1628] mb-6">
              Defense Sectors
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Delivering advanced solutions across critical defense domains.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Maritime */}
            <div className="group relative overflow-hidden">
              <div className="aspect-[4/3] bg-[#0d1e36] relative overflow-hidden">
                <img
                  src="/images/hero-naval-vessel.jpg"
                  alt="Maritime Operations"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">Maritime</h3>
                  <p className="text-white/70 text-sm">Surface vessels, submarines, and naval platforms</p>
                </div>
              </div>
            </div>

            {/* Land */}
            <div className="group relative overflow-hidden">
              <div className="aspect-[4/3] bg-[#0d1e36] relative overflow-hidden">
                <img
                  src="/images/technology-circuit-pattern.jpg"
                  alt="Land Systems"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">Land</h3>
                  <p className="text-white/70 text-sm">Ground-based systems and forward operations</p>
                </div>
              </div>
            </div>

            {/* Aerospace */}
            <div className="group relative overflow-hidden">
              <div className="aspect-[4/3] bg-[#0d1e36] relative overflow-hidden">
                <img
                  src="/images/wave-pattern-abstract.jpg"
                  alt="Aerospace Systems"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">Aerospace</h3>
                  <p className="text-white/70 text-sm">Aviation and space-based applications</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#c9a227]">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0a1628] mb-4">
                Ready to Discuss Your Requirements?
              </h2>
              <p className="text-[#0a1628]/80 text-lg">
                Contact our team to learn how Poseidon Defense Industries can support your mission.
              </p>
            </div>
            <Link href="/contact">
              <a>
                <Button size="lg" className="bg-[#0a1628] hover:bg-[#0d1e36] text-white font-semibold uppercase tracking-wider text-sm px-10 py-6 whitespace-nowrap">
                  Contact Us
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
