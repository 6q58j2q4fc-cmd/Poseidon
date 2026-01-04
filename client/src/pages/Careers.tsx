import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Briefcase, Clock, Shield, Zap, Lightbulb, Users } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";

const openPositions = [
  {
    title: "Senior AI/ML Engineer",
    department: "Engineering",
    location: "Lexington, KY",
    type: "Full-time",
    description: "Lead development of AI systems for advanced manufacturing applications."
  },
  {
    title: "Mechanical Systems Engineer",
    department: "Engineering",
    location: "Lexington, KY",
    type: "Full-time",
    description: "Design and optimize systems for demanding operational environments."
  },
  {
    title: "Defense Program Manager",
    department: "Operations",
    location: "Lexington, KY",
    type: "Full-time",
    description: "Manage government contracts and defense program execution."
  },
  {
    title: "Business Development Director",
    department: "Sales",
    location: "Remote / Lexington, KY",
    type: "Full-time",
    description: "Drive strategic partnerships with defense contractors and government agencies."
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
    description: "Industry-leading salaries with performance bonuses."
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
  const handleApply = () => {
    toast.info("Please send your resume to support@PosDef.com");
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-[#0d1e36] overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Careers</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Join Our Team
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Help shape the future of defense manufacturing technology at Poseidon Defense Industries.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Benefits</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">Why Join Poseidon?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Be part of a mission-driven team developing technology for national defense.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-[#f8f9fa] p-8 text-center border-t-4 border-[#c9a227]">
                <div className="w-14 h-14 bg-[#0d1e36] rounded flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-7 h-7 text-[#c9a227]" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0a1628] mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Culture</p>
              <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">Our Culture</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At Poseidon Defense Industries, we foster an environment of innovation, collaboration, and excellence. Our team members are empowered to push boundaries and develop solutions that make a real difference in national security.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                We believe in investing in our people through continuous learning opportunities and mentorship programs. Our leadership team is committed to developing the next generation of defense technology innovators.
              </p>
              <div className="space-y-3">
                {[
                  "Collaborative, mission-focused environment",
                  "Direct impact on national defense capabilities",
                  "Access to world-class expertise and resources",
                  "Flexible work arrangements and work-life balance"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[#c9a227] rounded-full" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#0d1e36] p-10">
              <h3 className="font-display text-2xl font-bold text-[#c9a227] mb-8">Our Values</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-white mb-2">Innovation</h4>
                  <p className="text-sm text-white/70">We push the boundaries of what's possible in defense technology.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">Excellence</h4>
                  <p className="text-sm text-white/70">We hold ourselves to the highest standards in everything we do.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">Integrity</h4>
                  <p className="text-sm text-white/70">We operate with transparency, honesty, and ethical responsibility.</p>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-2">Service</h4>
                  <p className="text-sm text-white/70">We are committed to supporting those who defend our nation.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Opportunities</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">Open Positions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore current opportunities to join our growing team.
            </p>
          </div>
          
          <div className="space-y-6 max-w-4xl mx-auto">
            {openPositions.map((position, i) => (
              <div key={i} className="bg-[#f8f9fa] p-6 border-l-4 border-[#c9a227] hover:bg-[#f0f1f2] transition-colors">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-xl text-[#0a1628] mb-2">
                      {position.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">{position.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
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
                  <Button 
                    onClick={handleApply}
                    className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm whitespace-nowrap"
                  >
                    Apply Now
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#0d1e36]">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">Don't See the Right Fit?</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            We're always looking for exceptional talent. Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <Link href="/contact">
            <a>
              <Button size="lg" className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-10">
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
