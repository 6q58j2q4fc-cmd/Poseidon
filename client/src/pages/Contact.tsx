import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send to a backend
    console.log("Form submitted:", formData);
    alert("Thank you for your inquiry. We will contact you shortly.");
    setFormData({ name: "", email: "", phone: "", company: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b-2 border-accent bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex items-center justify-between h-20">
          <Link href="/">
            <a className="flex items-center gap-3">
              <img
                src="/images/poseidon-logo.png"
                alt="Poseidon Defense Industries"
                className="h-16 w-16"
              />
              <div>
                <div className="text-xs font-semibold text-accent">POSEIDON™</div>
                <span className="font-display font-bold text-lg">Defense Industries</span>
              </div>
            </a>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about">
              <a className="text-sm font-semibold hover:text-accent transition-colors">About</a>
            </Link>
            <Link href="/products">
              <a className="text-sm font-semibold hover:text-accent transition-colors">Products</a>
            </Link>
            <Link href="/capabilities">
              <a className="text-sm font-semibold hover:text-accent transition-colors">Capabilities</a>
            </Link>
            <Link href="/contact">
              <a className="text-sm font-semibold hover:text-accent transition-colors">Contact</a>
            </Link>
          </div>
          <Button size="sm" className="bg-accent hover:bg-accent/90 text-secondary">
            Inquire Now
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-secondary text-secondary-foreground py-20">
          <div className="container">
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
              Contact Poseidon Defense Industries
            </h1>
            <p className="text-xl max-w-3xl">
              Get in touch with our team to discuss partnership opportunities and Sea Forge™ Revolutionary AI 3D Printing Technology.
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                {
                  icon: Phone,
                  title: "Phone",
                  content: "+1-857-386-0878",
                  subtext: "Available Monday-Friday, 9AM-5PM EST"
                },
                {
                  icon: Mail,
                  title: "Email",
                  content: "support@PosDef.com",
                  subtext: "Response within 24 hours"
                },
                {
                  icon: MapPin,
                  title: "Headquarters",
                  content: "Lexington, Kentucky",
                  subtext: "Fayette County"
                }
              ].map((info, i) => (
                <Card key={i} className="p-8 border-2 border-accent/30 text-center hover:border-accent transition-colors">
                  <info.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="font-display font-bold text-lg mb-2">{info.title}</h3>
                  <p className="font-semibold text-lg mb-2">{info.content}</p>
                  <p className="text-sm text-muted-foreground">{info.subtext}</p>
                </Card>
              ))}
            </div>

            {/* Full Address */}
            <div className="bg-secondary/5 border-2 border-accent p-12 rounded-lg mb-16">
              <h2 className="font-display text-2xl font-bold mb-6 text-accent">Mailing Address</h2>
              <p className="text-lg leading-relaxed">
                ATT: Poseidon Defense Industries LLC<br />
                828 Lane Allen Road, Ste 219<br />
                Lexington, KY 40504<br />
                County: Fayette<br />
                <br />
                <span className="text-sm text-muted-foreground italic">Sea Forge™ Revolutionary AI 3D Printing Technology - Patent Pending</span>
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-20 md:py-32 bg-muted/20">
          <div className="container max-w-2xl">
            <h2 className="font-display text-4xl font-bold mb-12 text-center">Send Us a Message</h2>
            <Card className="p-12 border-2 border-accent/30">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border-2 border-border rounded-sm focus:border-accent focus:outline-none transition-colors"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border-2 border-border rounded-sm focus:border-accent focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border-2 border-border rounded-sm focus:border-accent focus:outline-none transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border-2 border-border rounded-sm focus:border-accent focus:outline-none transition-colors"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border-2 border-border rounded-sm focus:border-accent focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your inquiry..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-secondary font-semibold"
                >
                  Send Inquiry
                </Button>
              </form>
            </Card>
          </div>
        </section>

        {/* Partnership Info */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container max-w-3xl mx-auto">
            <h2 className="font-display text-4xl font-bold mb-12 text-center">Partnership Opportunities</h2>
            <div className="space-y-6 text-lg text-muted-foreground">
              <p>
                Poseidon Defense Industries actively seeks partnerships with government agencies, defense contractors, and technology innovators. We specialize in:
              </p>
              <ul className="space-y-3 ml-6">
                <li className="flex gap-3">
                  <span className="text-accent font-bold">▪</span>
                  <span>Government contracts (CRADA, OTA, and direct procurement)</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">▪</span>
                  <span>Defense contractor integrations and licensing</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">▪</span>
                  <span>Joint development and co-innovation programs</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-accent font-bold">▪</span>
                  <span>Technology transfer and capability deployment</span>
                </li>
              </ul>
              <p className="pt-4">
                Contact our business development team to explore how Sea Forge™ Revolutionary AI 3D Printing Technology can enhance your defense capabilities.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground border-t-2 border-accent">
        <div className="container py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-start">
              <img
                src="/images/poseidon-logo.png"
                alt="Poseidon Defense Industries"
                className="h-20 w-20 mb-4"
              />
              <h3 className="font-display font-bold text-lg mb-2">Poseidon™ Defense Industries</h3>
              <p className="text-sm text-secondary-foreground/80">Maritime Superiority Systems</p>
            </div>
            <div>
              <h4 className="font-display font-bold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <Link href="/"><a className="hover:text-accent transition-colors">Home</a></Link>
                <Link href="/about"><a className="hover:text-accent transition-colors">About</a></Link>
                <Link href="/products"><a className="hover:text-accent transition-colors">Products</a></Link>
                <Link href="/contact"><a className="hover:text-accent transition-colors">Contact</a></Link>
              </div>
            </div>
            <div className="text-4xl">🇺🇸</div>
          </div>
          <div className="border-t border-secondary-foreground/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary-foreground/60">
              <p>© 2025 Poseidon Defense Industries LLC. All Rights Reserved.</p>
              <p>Sea Forge™ Technology - Patent Pending</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
