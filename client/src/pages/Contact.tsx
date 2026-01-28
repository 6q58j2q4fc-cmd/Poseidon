import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, Download, FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    inquiryType: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your inquiry. Our team will respond within 24-48 business hours.");
    setFormData({ name: "", email: "", phone: "", organization: "", inquiryType: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-24 bg-[#0d1e36] overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Contact Us</p>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-white/70 leading-relaxed">
              Contact our team to discuss how Poseidon Defense Industries can support your mission requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-white">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#0a1628] mb-4">Contact Information</h2>
                <p className="text-gray-600">
                  Reach out to our team directly using the information below.
                </p>
              </div>

              <div className="bg-[#f8f9fa] p-6 border-l-4 border-[#c9a227]">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-[#c9a227] flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold text-[#0a1628] mb-2">Mailing Address</h3>
                    <p className="text-gray-600 text-sm">
                      ATT: Poseidon Defense Industries LLC<br />
                      828 Lane Allen Road, Ste 219<br />
                      Lexington, KY 40504<br />
                      Fayette County
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f9fa] p-6 border-l-4 border-[#c9a227]">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-[#c9a227] flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold text-[#0a1628] mb-2">Phone</h3>
                    <a href="tel:+18573860878" className="text-gray-600 hover:text-[#c9a227] transition-colors">
                      +1-857-386-0878
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f9fa] p-6 border-l-4 border-[#c9a227]">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-[#c9a227] flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold text-[#0a1628] mb-2">Email</h3>
                    <a href="mailto:support@PosDef.com" className="text-gray-600 hover:text-[#c9a227] transition-colors">
                      support@PosDef.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-[#f8f9fa] p-6 border-l-4 border-[#c9a227]">
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-[#c9a227] flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold text-[#0a1628] mb-2">Business Hours</h3>
                    <p className="text-gray-600 text-sm">
                      Monday - Friday: 9:00 AM - 5:00 PM EST<br />
                      Saturday - Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-[#f8f9fa] p-8">
                <h2 className="font-display text-2xl font-bold text-[#0a1628] mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-[#0a1628]">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        required
                        className="border-gray-300 focus:border-[#c9a227]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-[#0a1628]">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@organization.com"
                        required
                        className="border-gray-300 focus:border-[#c9a227]"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-[#0a1628]">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="border-gray-300 focus:border-[#c9a227]"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="organization" className="text-[#0a1628]">Organization *</Label>
                      <Input
                        id="organization"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Your organization"
                        required
                        className="border-gray-300 focus:border-[#c9a227]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inquiryType" className="text-[#0a1628]">Inquiry Type *</Label>
                    <Select
                      value={formData.inquiryType}
                      onValueChange={(value) => setFormData({ ...formData, inquiryType: value })}
                    >
                      <SelectTrigger className="border-gray-300">
                        <SelectValue placeholder="Select inquiry type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="government">Government Inquiry</SelectItem>
                        <SelectItem value="partnership">Partnership Opportunity</SelectItem>
                        <SelectItem value="product">Product Information</SelectItem>
                        <SelectItem value="licensing">Technology Licensing</SelectItem>
                        <SelectItem value="careers">Career Opportunities</SelectItem>
                        <SelectItem value="media">Media/Press</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-[#0a1628]">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe your inquiry..."
                      rows={6}
                      required
                      className="border-gray-300 focus:border-[#c9a227]"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm py-6"
                  >
                    Submit Inquiry
                  </Button>

                  <p className="text-xs text-gray-500">
                    By submitting this form, you agree to our Privacy Policy and Terms of Service.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability Statement Download */}
      <section className="py-16 bg-[#0d1e36]">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/5 border border-white/10 p-10 flex flex-col md:flex-row items-center gap-8">
              <div className="w-20 h-20 bg-[#c9a227] rounded flex items-center justify-center flex-shrink-0">
                <FileText className="w-10 h-10 text-[#0a1628]" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-display text-2xl font-bold text-white mb-3">Capability Statement</h3>
                <p className="text-white/70 mb-6">
                  Download our official capability statement for procurement documentation and contract evaluation purposes.
                </p>
                <a href="/documents/Poseidon_Defense_Industries_Capability_Statement.pdf" download>
                  <Button className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-sm px-8">
                    <Download className="mr-2 w-4 h-4" />
                    Download PDF
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Government Contracting */}
      <section className="py-24 bg-[#f8f9fa]">
        <div className="container">
          <div className="text-center mb-12">
            <p className="text-[#c9a227] font-semibold tracking-wider uppercase text-sm mb-4">Contracting</p>
            <h2 className="font-display text-4xl font-bold text-[#0a1628] mb-6">Government Contracting</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Poseidon Defense Industries supports government acquisition through multiple contracting vehicles.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 border-t-4 border-[#c9a227]">
              <h3 className="font-display font-bold text-xl text-[#0a1628] mb-3">CRADA</h3>
              <p className="text-gray-600 text-sm">
                Cooperative Research and Development Agreements for collaborative technology development with government laboratories.
              </p>
            </div>
            <div className="bg-white p-8 border-t-4 border-[#c9a227]">
              <h3 className="font-display font-bold text-xl text-[#0a1628] mb-3">OTA</h3>
              <p className="text-gray-600 text-sm">
                Other Transaction Authority agreements for rapid prototyping and technology demonstration programs.
              </p>
            </div>
            <div className="bg-white p-8 border-t-4 border-[#c9a227]">
              <h3 className="font-display font-bold text-xl text-[#0a1628] mb-3">Traditional Contracts</h3>
              <p className="text-gray-600 text-sm">
                Standard government contracting through GSA schedules, direct contracts, and subcontracting arrangements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0d1e36]">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Proudly Supporting U.S. Defense Innovation
          </h2>
          <p className="text-white/70 mb-6">
            Poseidon Defense Industries LLC — Sea Forge™ Patent Pending
          </p>
          <span className="text-4xl">🇺🇸</span>
        </div>
      </section>
    </Layout>
  );
}
