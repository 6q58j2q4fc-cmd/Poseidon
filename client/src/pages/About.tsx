import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Target, Award, Users, ArrowRight, CheckCircle } from "lucide-react";

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-[#0d1e36] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/wave-pattern-abstract.jpg')] bg-cover bg-center" />
        </div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">About Us</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Advancing Defense Through Innovation
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Poseidon Defense Industries is a defense technology company dedicated to developing advanced manufacturing solutions that enhance operational readiness and mission success.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Our Company</p>
              <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">
                Founded on Excellence
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Established in 2025, Poseidon Defense Industries was founded with a singular mission: to revolutionize defense manufacturing through innovative technology. Our team brings together expertise from leading institutions including MIT and Harvard, combined with deep experience in defense systems and advanced manufacturing.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Headquartered in Lexington, Kentucky, we are committed to supporting U.S. defense innovation and strengthening national security through our proprietary Sea Forge™ technology platform.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#f8f9fa] p-6">
                  <p className="font-display text-3xl font-bold text-[#c9a227] mb-1">2025</p>
                  <p className="text-sm text-gray-600">Year Founded</p>
                </div>
                <div className="bg-[#f8f9fa] p-6">
                  <p className="font-display text-3xl font-bold text-[#c9a227] mb-1">USA</p>
                  <p className="text-sm text-gray-600">Headquarters</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="/images/hero-naval-vessel.jpg"
                alt="Defense Operations"
                className="w-full rounded shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-white p-10 border-l-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0a1628] mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver advanced manufacturing solutions that enhance defense readiness, reduce operational dependencies, and enable mission success across all domains. We are committed to providing our defense partners with technology that makes a measurable difference in operational capability.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white p-10 border-l-4 border-[#c9a227]">
              <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-[#c9a227]" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0a1628] mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the leading provider of advanced manufacturing technology for defense applications, setting the standard for innovation, reliability, and operational impact. We envision a future where our technology enables unprecedented levels of readiness and sustainability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Leadership</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">
              Expert Leadership Team
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our leadership team combines world-class expertise in defense technology, advanced manufacturing, artificial intelligence, and business strategy. With backgrounds from MIT, Harvard, and leading defense organizations, our team brings the experience and vision needed to deliver breakthrough solutions.
            </p>
          </div>

          <div className="bg-[#0d1e36] p-12 text-center">
            <div className="w-16 h-16 bg-[#c9a227]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-[#c9a227]" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white mb-4">
              MIT & Harvard Alumni Leadership
            </h3>
            <p className="text-white/70 max-w-2xl mx-auto leading-relaxed mb-8">
              Our founding team includes certified design thinking experts and technology leaders with extensive experience in defense systems, AI/ML, and advanced manufacturing. We bring together the best minds to solve the most challenging problems in defense technology.
            </p>
            <Link href="/contact">
              <a>
                <Button className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-8">
                  Connect With Our Team
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Our Values</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">
              What Drives Us
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Innovation", desc: "Pushing boundaries to develop breakthrough solutions" },
              { title: "Integrity", desc: "Operating with honesty and ethical standards" },
              { title: "Excellence", desc: "Delivering the highest quality in everything we do" },
              { title: "Partnership", desc: "Building lasting relationships with our customers" }
            ].map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-[#c9a227] rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-[#0a1628]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#0a1628] mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0d1e36]">
        <div className="container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
            Partner With Poseidon Defense Industries
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
            Learn how our advanced manufacturing solutions can support your mission requirements.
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
