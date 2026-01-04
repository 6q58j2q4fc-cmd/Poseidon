import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, Clock, Building2, Globe } from "lucide-react";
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
      <section className="bg-secondary text-secondary-foreground py-20">
        <div className="container">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-secondary-foreground/90 max-w-3xl">
            Connect with Poseidon Defense Industries to explore partnership opportunities, request product information, or discuss your defense manufacturing requirements.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold mb-6">Get in Touch</h2>
                <p className="text-muted-foreground mb-8">
                  Our team is ready to assist with inquiries regarding Sea Forge™ Revolutionary AI 3D Printing Technology, partnership opportunities, and government contracting.
                </p>
              </div>

              <Card className="p-6 card-enterprise">
                <div className="flex items-start gap-4">
                  <Building2 className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold mb-2">Headquarters</h3>
                    <p className="text-muted-foreground text-sm">
                      ATT: Poseidon Defense Industries LLC<br />
                      828 Lane Allen Road, Ste 219<br />
                      Lexington, KY 40504<br />
                      Fayette County
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 card-enterprise">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold mb-2">Email</h3>
                    <p className="text-muted-foreground text-sm">
                      General Inquiries:<br />
                      <a href="mailto:support@PosDef.com" className="text-accent hover:underline">support@PosDef.com</a>
                    </p>
                    <p className="text-muted-foreground text-sm mt-2">
                      Business Development:<br />
                      <a href="mailto:partnerships@PosDef.com" className="text-accent hover:underline">partnerships@PosDef.com</a>
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 card-enterprise">
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold mb-2">Phone</h3>
                    <p className="text-muted-foreground text-sm">
                      Main: <a href="tel:+18573860878" className="text-accent hover:underline">+1-857-386-0878</a>
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 card-enterprise">
                <div className="flex items-start gap-4">
                  <Globe className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold mb-2">Website</h3>
                    <p className="text-muted-foreground text-sm">
                      <a href="https://PosDef.com" className="text-accent hover:underline">PosDef.com</a>
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 card-enterprise">
                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-display font-bold mb-2">Business Hours</h3>
                    <p className="text-muted-foreground text-sm">
                      Monday - Friday: 9:00 AM - 5:00 PM EST<br />
                      Saturday - Sunday: Closed
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-8 card-enterprise">
                <h2 className="font-display text-2xl font-bold mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Smith"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john.smith@organization.gov"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1-XXX-XXX-XXXX"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="organization">Organization *</Label>
                      <Input
                        id="organization"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Organization Name"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="inquiryType">Inquiry Type *</Label>
                    <Select
                      value={formData.inquiryType}
                      onValueChange={(value) => setFormData({ ...formData, inquiryType: value })}
                    >
                      <SelectTrigger>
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
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe your inquiry in detail..."
                      rows={6}
                      required
                    />
                  </div>

                  <div className="pt-4">
                    <Button type="submit" className="w-full md:w-auto bg-accent hover:bg-accent/90 text-accent-foreground">
                      Submit Inquiry
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    By submitting this form, you agree to our Privacy Policy and Terms of Service. Your information will be handled in accordance with applicable data protection regulations.
                  </p>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Government Contracting */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold mb-4">Government Contracting</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Poseidon Defense Industries is positioned to support government acquisition through multiple contracting vehicles.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 card-enterprise">
              <h3 className="font-display font-bold text-xl mb-3">CRADA</h3>
              <p className="text-muted-foreground text-sm">
                Cooperative Research and Development Agreements for collaborative technology development with government laboratories and agencies.
              </p>
            </Card>
            <Card className="p-6 card-enterprise">
              <h3 className="font-display font-bold text-xl mb-3">OTA</h3>
              <p className="text-muted-foreground text-sm">
                Other Transaction Authority agreements for rapid prototyping and technology demonstration programs outside traditional FAR-based contracts.
              </p>
            </Card>
            <Card className="p-6 card-enterprise">
              <h3 className="font-display font-bold text-xl mb-3">Traditional Contracts</h3>
              <p className="text-muted-foreground text-sm">
                Standard government contracting through GSA schedules, direct contracts, and subcontracting arrangements with prime contractors.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* B2B Partnerships */}
      <section className="section-padding bg-background">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold mb-4">B2B Partnerships</h2>
            <p className="text-lg text-muted-foreground">
              Strategic collaboration opportunities for defense contractors and technology partners.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 card-enterprise">
              <h3 className="font-display font-bold text-xl mb-3">Prime Contractors</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Partner with Poseidon Defense Industries to integrate Sea Forge™ technology into your platform offerings and enhance your competitive positioning.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Technology licensing agreements</li>
                <li>• System integration support</li>
                <li>• Joint proposal development</li>
                <li>• Subcontracting arrangements</li>
              </ul>
            </Card>
            <Card className="p-6 card-enterprise">
              <h3 className="font-display font-bold text-xl mb-3">Technology Partners</h3>
              <p className="text-muted-foreground text-sm mb-4">
                Collaborate on advancing the state of the art in defense manufacturing through joint R&D and technology development programs.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Joint research initiatives</li>
                <li>• Technology co-development</li>
                <li>• Academic partnerships</li>
                <li>• Innovation consortiums</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-xl mx-auto">
            Contact our team today to discuss how Sea Forge™ Revolutionary AI 3D Printing Technology can support your mission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="mailto:support@PosDef.com">
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Mail className="mr-2 w-4 h-4" />
                Email Us
              </Button>
            </a>
            <a href="tel:+18573860878">
              <Button variant="outline" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                <Phone className="mr-2 w-4 h-4" />
                Call Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
