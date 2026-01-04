import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Phone, Mail, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Newsroom", href: "/newsroom" },
  { label: "Careers", href: "/careers" },
  { label: "Investors", href: "/investors" },
  { label: "Contact", href: "/contact" },
];

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Skip Link for Accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Top Bar */}
      <div className="bg-[#0a1628] text-white/80 text-xs py-2.5 hidden lg:block border-b border-white/10">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-8">
            <a href="tel:+18573860878" className="flex items-center gap-2 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>+1-857-386-0878</span>
            </a>
            <a href="mailto:support@PosDef.com" className="flex items-center gap-2 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5" />
              <span>support@PosDef.com</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-white/60">Proudly Supporting U.S. Defense Innovation</span>
            <span className="text-xl">🇺🇸</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0d1e36]/98 shadow-xl backdrop-blur-md" : "bg-[#0d1e36]"} border-b border-white/5`}>
        <nav className="container" aria-label="Main navigation">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <Link href="/">
              <a className="flex items-center gap-4 group" aria-label="Poseidon Defense Industries Home">
                <img
                  src="/images/poseidon-logo-clean.png"
                  alt="Poseidon Defense Industries"
                  className="h-20 w-auto transition-transform group-hover:scale-105"
                />
                <div className="hidden sm:block">
                  <div className="text-[#c9a227] text-xs font-semibold tracking-[0.2em] uppercase">Poseidon™</div>
                  <span className="font-display font-bold text-xl text-white tracking-tight">Defense Industries</span>
                  <div className="text-xs text-white/50 tracking-wide">Maritime Superiority Systems</div>
                </div>
              </a>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link key={item.label} href={item.href}>
                  <a className={`px-4 py-2 text-sm font-medium transition-colors ${location === item.href ? "text-[#c9a227]" : "text-white/80 hover:text-white"}`}>
                    {item.label}
                  </a>
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link href="/contact">
                <a>
                  <Button className="bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold uppercase tracking-wider text-xs px-6 py-2.5">
                    Request Information
                  </Button>
                </a>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-white/10 py-4 bg-[#0d1e36]">
              {navItems.map((item) => (
                <Link key={item.label} href={item.href}>
                  <a className="block px-4 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors">
                    {item.label}
                  </a>
                </Link>
              ))}
              <div className="px-4 pt-4">
                <Link href="/contact">
                  <a>
                    <Button className="w-full bg-[#c9a227] hover:bg-[#b8922a] text-[#0a1628] font-semibold">
                      Request Information
                    </Button>
                  </a>
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0a1628] text-white" role="contentinfo">
        {/* Main Footer */}
        <div className="container py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <img
                  src="/images/poseidon-logo-clean.png"
                  alt="Poseidon Defense Industries"
                  className="h-20 w-auto"
                />
                <div>
                  <div className="text-[#c9a227] text-xs font-semibold tracking-[0.15em] uppercase">Poseidon™</div>
                  <span className="font-display font-bold text-lg text-white">Defense Industries</span>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Advancing defense capabilities through innovative manufacturing solutions and AI-driven systems.
              </p>
              <p className="text-[#c9a227] text-sm font-semibold">
                Sea Forge™ — Patent Pending
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-6">Company</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/about"><a className="text-white/60 hover:text-white transition-colors">About Us</a></Link></li>
                <li><Link href="/capabilities"><a className="text-white/60 hover:text-white transition-colors">Capabilities</a></Link></li>
                <li><Link href="/products"><a className="text-white/60 hover:text-white transition-colors">Products</a></Link></li>
                <li><Link href="/newsroom"><a className="text-white/60 hover:text-white transition-colors">Newsroom</a></Link></li>
                <li><Link href="/careers"><a className="text-white/60 hover:text-white transition-colors">Careers</a></Link></li>
                <li><Link href="/investors"><a className="text-white/60 hover:text-white transition-colors">Investors</a></Link></li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-6">Legal</h4>
              <ul className="space-y-3 text-sm">
                <li><Link href="/privacy"><a className="text-white/60 hover:text-white transition-colors">Privacy Policy</a></Link></li>
                <li><Link href="/terms"><a className="text-white/60 hover:text-white transition-colors">Terms of Service</a></Link></li>
                <li><Link href="/ip-policy"><a className="text-white/60 hover:text-white transition-colors">IP Policy</a></Link></li>
                <li><Link href="/policies"><a className="text-white/60 hover:text-white transition-colors">Policies & Procedures</a></Link></li>
                <li><Link href="/cookies"><a className="text-white/60 hover:text-white transition-colors">Cookie Notice</a></Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-6">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#c9a227]" />
                  <span className="text-white/60">
                    ATT: Poseidon Defense Industries LLC<br />
                    828 Lane Allen Road, Ste 219<br />
                    Lexington, KY 40504
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 flex-shrink-0 text-[#c9a227]" />
                  <a href="tel:+18573860878" className="text-white/60 hover:text-white transition-colors">+1-857-386-0878</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 flex-shrink-0 text-[#c9a227]" />
                  <a href="mailto:support@PosDef.com" className="text-white/60 hover:text-white transition-colors">support@PosDef.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10">
          <div className="container py-6">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-white/40">
                <span>© 2025 Poseidon Defense Industries LLC. All Rights Reserved.</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-white/40">Proudly American</span>
                <span className="text-2xl">🇺🇸</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
