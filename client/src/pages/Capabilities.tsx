import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Cpu, Shield, Cog, Users, FileCheck, Wrench } from "lucide-react";

export default function Capabilities() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-[#0d1e36] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/wave-pattern-abstract.jpg')] bg-cover bg-center" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Capabilities</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Defense Technology Expertise
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Comprehensive capabilities spanning research, development, and deployment of advanced defense systems.
            </p>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">What We Do</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">
              Core Capabilities
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our team delivers comprehensive solutions across the defense technology lifecycle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#f8f9fa] p-8 border-l-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Cpu className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">AI & Machine Learning</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced artificial intelligence and machine learning systems for defense applications, including predictive analytics and autonomous operations.
              </p>
            </div>

            <div className="bg-[#f8f9fa] p-8 border-l-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Cog className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">Advanced Manufacturing</h3>
              <p className="text-gray-600 leading-relaxed">
                Next-generation manufacturing technologies designed for defense-grade quality, reliability, and performance in challenging environments.
              </p>
            </div>

            <div className="bg-[#f8f9fa] p-8 border-l-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">Systems Integration</h3>
              <p className="text-gray-600 leading-relaxed">
                Seamless integration of advanced technologies into existing defense platforms across maritime, land, and aerospace domains.
              </p>
            </div>

            <div className="bg-[#f8f9fa] p-8 border-l-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">Design Thinking</h3>
              <p className="text-gray-600 leading-relaxed">
                Certified design thinking methodology applied to defense challenges, ensuring user-centered solutions that meet operational requirements.
              </p>
            </div>

            <div className="bg-[#f8f9fa] p-8 border-l-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <FileCheck className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">R&D Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                Cutting-edge research and development capabilities with expertise from MIT and Harvard alumni driving innovation.
              </p>
            </div>

            <div className="bg-[#f8f9fa] p-8 border-l-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Wrench className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a1628] mb-4">Technical Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Comprehensive technical support and training services ensuring successful deployment and sustained operational capability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Domains */}
      <section className="py-24 bg-[#0d1e36]">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Domains</p>
            <h2 className="font-display text-4xl font-bold text-white mb-6">
              Operational Domains
            </h2>
            <p className="text-lg text-white/70 max-w-3xl mx-auto">
              Our solutions are engineered for deployment across all defense domains.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="relative group overflow-hidden">
              <div className="aspect-[4/3] relative">
                <img
                  src="/images/hero-naval-vessel.jpg"
                  alt="Maritime Operations"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">Maritime</h3>
                  <p className="text-white/70 text-sm">Naval vessels, submarines, and maritime platforms</p>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden">
              <div className="aspect-[4/3] relative">
                <img
                  src="/images/technology-circuit-pattern.jpg"
                  alt="Land Operations"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-display text-2xl font-bold text-white mb-2">Land</h3>
                  <p className="text-white/70 text-sm">Ground systems and forward operations</p>
                </div>
              </div>
            </div>

            <div className="relative group overflow-hidden">
              <div className="aspect-[4/3] relative">
                <img
                  src="/images/wave-pattern-abstract.jpg"
                  alt="Aerospace Operations"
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

      {/* Why Choose Us */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Why Poseidon</p>
              <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">
                Why Choose Poseidon Defense Industries
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We combine world-class expertise with innovative technology to deliver solutions that make a measurable difference in operational capability.
              </p>

              <div className="space-y-4">
                {[
                  "MIT and Harvard alumni leadership team",
                  "Certified design thinking experts",
                  "Proprietary patent-pending technology",
                  "Multi-domain integration capability",
                  "Comprehensive support and training",
                  "Proven commitment to U.S. defense"
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#c9a227] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0d1e36] p-10">
              <h3 className="font-display text-2xl font-bold text-white mb-6">Our Commitment</h3>
              <p className="text-white/70 leading-relaxed mb-6">
                Poseidon Defense Industries is committed to advancing U.S. defense capabilities through innovative technology and unwavering dedication to mission success.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                We work closely with our government and industry partners to ensure our solutions meet the highest standards of quality, reliability, and performance.
              </p>
              <Link href="/contact">
                <a>
                  <Button className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-8">
                    Partner With Us
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#c9a227]">
        <div className="container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0a1628] mb-6">
            Ready to Explore Our Capabilities?
          </h2>
          <p className="text-[#0a1628]/80 text-lg mb-8 max-w-2xl mx-auto">
            Contact our team to discuss how Poseidon Defense Industries can support your mission requirements.
          </p>
          <Link href="/contact">
            <a>
              <Button size="lg" className="bg-[#0a1628] hover:bg-[#0d1e36] text-white font-semibold uppercase tracking-wider text-sm px-10">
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
