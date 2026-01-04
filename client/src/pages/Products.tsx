import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Anchor, Plane, Shield, CheckCircle2, Zap, Cpu, Settings } from "lucide-react";
import { Link } from "wouter";

const products = [
  {
    icon: Anchor,
    name: "Sea Forge™ Maritime",
    tagline: "Revolutionary AI 3D Printing for Naval Platforms",
    description: "The flagship Sea Forge™ system designed specifically for naval vessel integration. Enables stable, precision additive manufacturing in turbulent maritime environments through proprietary AI prediction and hybrid damping technology.",
    features: [
      "Sub-15 micrometer precision stability at sea",
      "AI-driven wave motion prediction and compensation",
      "Wire-fed additive manufacturing (no powder hazards)",
      "Hybrid damping stabilization system",
      "Shipboard-safe operation (no argon required)",
      "Real-time quality monitoring and control"
    ],
    applications: ["Surface vessels", "Submarines", "Aircraft carriers", "Support ships"]
  },
  {
    icon: Shield,
    name: "Sea Forge™ Land",
    tagline: "Mobile Manufacturing for Ground Operations",
    description: "Adapted Sea Forge™ technology for land-based military operations. Provides rapid on-site manufacturing capability for forward operating bases, maintenance depots, and mobile command units.",
    features: [
      "Ruggedized for field deployment",
      "Rapid setup and teardown capability",
      "Multi-material manufacturing support",
      "Integrated logistics management",
      "Secure communications and data handling",
      "Autonomous operation modes"
    ],
    applications: ["Forward operating bases", "Maintenance depots", "Mobile command units", "Tactical operations"]
  },
  {
    icon: Plane,
    name: "Sea Forge™ Aerospace",
    tagline: "Advanced Manufacturing for Aerial Platforms",
    description: "Next-generation Sea Forge™ technology optimized for aerospace applications. Enables precision manufacturing for aircraft maintenance, satellite components, and space-based systems.",
    features: [
      "Aerospace-grade material compatibility",
      "Precision tolerances for flight-critical components",
      "Lightweight system architecture",
      "Integration with existing MRO workflows",
      "Certified quality assurance processes",
      "Remote operation capability"
    ],
    applications: ["Aircraft maintenance", "Satellite components", "Space systems", "UAV platforms"]
  }
];

const technologyFeatures = [
  {
    icon: Cpu,
    title: "AI Prediction Engine",
    description: "Proprietary machine learning algorithms that predict wave motion and environmental disturbances in real-time, enabling proactive compensation before disturbances affect manufacturing precision."
  },
  {
    icon: Settings,
    title: "Hybrid Damping System",
    description: "Multi-stage damping technology combining passive isolation, active compensation, and predictive adjustment to achieve unprecedented stability in dynamic environments."
  },
  {
    icon: Zap,
    title: "Wire-Fed Manufacturing",
    description: "Safe, efficient additive manufacturing using wire feedstock instead of hazardous powders, eliminating explosion risks and enabling operation in enclosed shipboard environments."
  }
];

export default function Products() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/anchorprint-system-hero.jpg"
            alt="Sea Forge Technology"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/85 to-secondary/60" />
        </div>
        <div className="container relative z-10 py-20">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-accent/20 border border-accent/40 rounded-sm">
            <span className="text-xs font-semibold text-accent uppercase tracking-widest">Patent Pending Technology</span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Sea Forge™<br />
            <span className="text-accent">Product Family</span>
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Revolutionary AI 3D Printing Technology engineered for defense platforms across sea, land, and aerospace domains.
          </p>
        </div>
      </section>

      {/* Technology Overview */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Core Technology</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Sea Forge™ Revolutionary AI 3D Printing Technology combines advanced AI, precision engineering, and innovative manufacturing to enable stable additive manufacturing in the most challenging environments.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {technologyFeatures.map((feature, i) => (
              <Card key={i} className="p-8 card-enterprise">
                <feature.icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="font-display font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Product Lines */}
      <section className="section-padding bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Product Lines</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive solutions tailored for specific operational domains and requirements.
            </p>
          </div>
          
          <div className="space-y-16">
            {products.map((product, i) => (
              <div key={i} className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="flex items-center gap-4 mb-4">
                    <product.icon className="w-10 h-10 text-accent" />
                    <div>
                      <h3 className="font-display font-bold text-2xl">{product.name}</h3>
                      <p className="text-accent font-semibold">{product.tagline}</p>
                    </div>
                  </div>
                  <p className="text-lg text-muted-foreground mb-6">{product.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-display font-bold mb-3">Key Features</h4>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {product.features.map((feature, j) => (
                        <div key={j} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-display font-bold mb-3">Applications</h4>
                    <div className="flex flex-wrap gap-2">
                      {product.applications.map((app, j) => (
                        <span key={j} className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-sm">
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Link href="/contact">
                    <a>
                      <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                        Request Information
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </a>
                  </Link>
                </div>
                
                <div className={`bg-secondary p-8 rounded-sm ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="aspect-video bg-secondary-foreground/10 rounded-sm flex items-center justify-center">
                    <product.icon className="w-24 h-24 text-accent" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="section-padding bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Performance Metrics</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Proven results that demonstrate the transformative impact of Sea Forge™ technology.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { metric: "<15 μm", label: "Precision Stability", detail: "Consistent accuracy in turbulent environments" },
              { metric: "95%", label: "Lead Time Reduction", detail: "From 90 days to 4.5 days average" },
              { metric: "514%", label: "3-Year ROI", detail: "Cumulative financial impact" },
              { metric: "$1.8B", label: "Annual Savings", detail: "Navy maintenance cost potential" }
            ].map((item, i) => (
              <Card key={i} className="p-6 card-enterprise text-center">
                <div className="text-4xl font-display font-bold text-accent mb-2">{item.metric}</div>
                <h3 className="font-display font-bold mb-1">{item.label}</h3>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Integration */}
      <section className="section-padding bg-muted/30">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold mb-4">Integration & Support</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive integration services and ongoing support for Sea Forge™ deployments.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 card-enterprise">
              <h3 className="font-display font-bold text-xl mb-4">Integration Services</h3>
              <ul className="space-y-3">
                {[
                  "Platform-specific system design and engineering",
                  "Installation and commissioning support",
                  "Operator and maintenance training",
                  "Integration with existing logistics systems",
                  "Custom material qualification"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
            
            <Card className="p-6 card-enterprise">
              <h3 className="font-display font-bold text-xl mb-4">Ongoing Support</h3>
              <ul className="space-y-3">
                {[
                  "24/7 technical support availability",
                  "Remote diagnostics and monitoring",
                  "Preventive maintenance programs",
                  "Software updates and enhancements",
                  "Spare parts and consumables supply"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-secondary-foreground">
        <div className="container text-center">
          <h2 className="font-display text-3xl font-bold mb-4">Ready to Learn More?</h2>
          <p className="text-secondary-foreground/80 mb-8 max-w-xl mx-auto">
            Contact our team to discuss how Sea Forge™ technology can enhance your platform's capabilities.
          </p>
          <Link href="/contact">
            <a>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Request Product Information
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </a>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
