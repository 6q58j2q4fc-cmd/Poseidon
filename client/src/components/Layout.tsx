import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Linkedin, Twitter } from "lucide-react";
import { useState, useEffect } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { label: "About", href: "/about", children: [
    { label: "Company Overview", href: "/about" },
    { label: "Leadership", href: "/about#leadership" },
    { label: "History", href: "/about#history" },
  ]},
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
    <div className="min-h-screen flex flex-col">
      {/* Skip Link for Accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Top Bar */}
      <div className="bg-secondary text-secondary-foreground text-xs py-2 hidden lg:block">
        <div className="container flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="tel:+18573860878" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Phone className="w-3 h-3" />
              <span>+1-857-386-0878</span>
            </a>
            <a href="mailto:support@PosDef.com" className="flex items-center gap-1 hover:text-accent transition-colors">
              <Mail className="w-3 h-3" />
              <span>support@PosDef.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-secondary-foreground/70">Proudly Supporting U.S. Defense Innovation</span>
            <span className="text-2xl">🇺🇸</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/98 shadow-lg backdrop-blur-sm" : "bg-background"}`}>
        <nav className="container" aria-label="Main navigation">
          <div className="flex items-center justify-between h-28 lg:h-36">
            {/* Logo - MUCH LARGER */}
            <Link href="/">
              <a className="flex items-center gap-5 group" aria-label="Poseidon Defense Industries Home">
                <img
                  src="/images/poseidon-logo.png"
                  alt="Poseidon Defense Industries"
                  className="h-24 w-24 lg:h-32 lg:w-32 transition-transform group-hover:scale-105"
                />
                <div className="hidden sm:block">
                  <div className="text-sm font-semibold text-accent tracking-widest">POSEIDON™</div>
                  <span className="font-display font-bold text-xl lg:text-2xl">Defense Industries</span>
                  <div className="text-sm text-muted-foreground">Maritime Superiority Systems</div>
                </div>
              </a>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div key={item.label} className="relative group">
                  <Link href={item.href}>
                    <a className={`px-4 py-2 text-sm font-medium transition-colors hover:text-accent flex items-center gap-1 ${location === item.href ? "text-accent" : ""}`}>
                      {item.label}
                      {item.children && <ChevronDown className="w-3 h-3" />}
                    </a>
                  </Link>
                  {item.children && (
                    <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="bg-card border border-border shadow-xl rounded-sm min-w-48 py-2">
                        {item.children.map((child) => (
                          <Link key={child.label} href={child.href}>
                            <a className="block px-4 py-2 text-sm hover:bg-muted hover:text-accent transition-colors">
                              {child.label}
                            </a>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link href="/contact">
                <a>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold uppercase tracking-wider text-xs px-6">
                    Request Information
                  </Button>
                </a>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-border py-4 animate-fade-in">
              {navItems.map((item) => (
                <Link key={item.label} href={item.href}>
                  <a className="block px-4 py-3 text-sm font-medium hover:bg-muted hover:text-accent transition-colors">
                    {item.label}
                  </a>
                </Link>
              ))}
              <div className="px-4 pt-4">
                <Link href="/contact">
                  <a>
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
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
      <footer className="bg-secondary text-secondary-foreground" role="contentinfo">
        {/* Main Footer */}
        <div className="container py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Company Info - MUCH LARGER LOGO */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-5 mb-6">
                <img
                  src="/images/poseidon-logo.png"
                  alt="Poseidon Defense Industries"
                  className="h-28 w-28 lg:h-36 lg:w-36"
                />
                <div>
                  <div className="text-sm font-semibold text-accent tracking-widest">POSEIDON™</div>
                  <span className="font-display font-bold text-2xl">Defense Industries</span>
                  <div className="text-sm text-secondary-foreground/70">Maritime Superiority Systems</div>
                </div>
              </div>
              <p className="text-secondary-foreground/80 text-sm mb-6 max-w-md">
                Poseidon Defense Industries is a leading innovator in advanced manufacturing and AI-driven defense systems, delivering Sea Forge™ Revolutionary AI 3D Printing Technology for maritime, land, and aerospace platforms.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="p-2 bg-secondary-foreground/10 rounded hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 bg-secondary-foreground/10 rounded hover:bg-accent hover:text-accent-foreground transition-colors" aria-label="Twitter">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-bold text-lg mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about"><a className="hover:text-accent transition-colors">About Us</a></Link></li>
                <li><Link href="/capabilities"><a className="hover:text-accent transition-colors">Capabilities</a></Link></li>
                <li><Link href="/products"><a className="hover:text-accent transition-colors">Products</a></Link></li>
                <li><Link href="/newsroom"><a className="hover:text-accent transition-colors">Newsroom</a></Link></li>
                <li><Link href="/careers"><a className="hover:text-accent transition-colors">Careers</a></Link></li>
              </ul>
            </div>

            {/* Legal & Policies */}
            <div>
              <h4 className="font-display font-bold text-lg mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/privacy"><a className="hover:text-accent transition-colors">Privacy Policy</a></Link></li>
                <li><Link href="/terms"><a className="hover:text-accent transition-colors">Terms of Service</a></Link></li>
                <li><Link href="/ip-policy"><a className="hover:text-accent transition-colors">IP Policy</a></Link></li>
                <li><Link href="/policies"><a className="hover:text-accent transition-colors">Policies & Procedures</a></Link></li>
                <li><Link href="/cookies"><a className="hover:text-accent transition-colors">Cookie Notice</a></Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-bold text-lg mb-4">Contact</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0 text-accent" />
                  <span>
                    ATT: Poseidon Defense Industries LLC<br />
                    828 Lane Allen Road, Ste 219<br />
                    Lexington, KY 40504<br />
                    Fayette County
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0 text-accent" />
                  <a href="tel:+18573860878" className="hover:text-accent transition-colors">+1-857-386-0878</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0 text-accent" />
                  <a href="mailto:support@PosDef.com" className="hover:text-accent transition-colors">support@PosDef.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-secondary-foreground/20">
          <div className="container py-6">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-secondary-foreground/60">
                <span>© 2025 Poseidon Defense Industries LLC. All Rights Reserved.</span>
                <span className="hidden lg:inline">|</span>
                <Link href="/privacy"><a className="hover:text-accent transition-colors">Privacy</a></Link>
                <span>|</span>
                <Link href="/terms"><a className="hover:text-accent transition-colors">Terms</a></Link>
                <span>|</span>
                <Link href="/ip-policy"><a className="hover:text-accent transition-colors">IP Policy</a></Link>
                <span>|</span>
                <Link href="/policies"><a className="hover:text-accent transition-colors">Policies</a></Link>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-accent font-semibold">Sea Forge™ - Patent Pending</span>
                <span className="text-xs text-secondary-foreground/60">|</span>
                <span className="text-xs text-secondary-foreground/60">Proudly American</span>
                <span className="text-3xl">🇺🇸</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
