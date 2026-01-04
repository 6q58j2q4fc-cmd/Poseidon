import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Shield, FileText, Lock, AlertTriangle, Scale, Globe } from "lucide-react";

export default function IPPolicy() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-16">
        <div className="container">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Intellectual Property Policy</h1>
          <p className="text-lg text-secondary-foreground/90 max-w-3xl">
            Poseidon Defense Industries' commitment to protecting proprietary technologies and respecting intellectual property rights.
          </p>
          <p className="text-sm text-secondary-foreground/60 mt-4">Effective Date: January 1, 2025 | Last Updated: January 4, 2025</p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="container max-w-4xl">
          {/* Introduction */}
          <Card className="p-8 card-enterprise mb-8">
            <div className="flex items-start gap-4">
              <Shield className="w-8 h-8 text-accent flex-shrink-0" />
              <div>
                <h2 className="font-display text-2xl font-bold mb-4">Policy Statement</h2>
                <p className="text-muted-foreground mb-4">
                  Poseidon Defense Industries LLC ("PDI," "we," "us," or "our") is committed to the protection, management, and responsible use of intellectual property. This Intellectual Property Policy outlines our approach to safeguarding proprietary technologies, including Sea Forge™ Revolutionary AI 3D Printing Technology, and our expectations regarding the intellectual property rights of others.
                </p>
                <p className="text-muted-foreground">
                  This policy applies to all employees, contractors, partners, vendors, and any third parties who interact with PDI's intellectual property or proprietary information.
                </p>
              </div>
            </div>
          </Card>

          {/* Proprietary Technologies */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Lock className="w-8 h-8 text-accent" />
              1. Proprietary Technologies
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">1.1 Sea Forge™ Technology</h3>
            <p className="text-muted-foreground mb-4">
              Sea Forge™ Revolutionary AI 3D Printing Technology represents a significant advancement in defense manufacturing capabilities. This technology is protected by:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li><strong>Patent Protection:</strong> Sea Forge™ technology is covered by pending patent applications in the United States and internationally. Patent Pending status applies to all core innovations.</li>
              <li><strong>Trade Secret Protection:</strong> Proprietary algorithms, manufacturing processes, and technical specifications are protected as trade secrets under applicable federal and state laws.</li>
              <li><strong>Trademark Protection:</strong> "Sea Forge™," "Poseidon Defense Industries™," and associated logos are registered or pending trademarks.</li>
              <li><strong>Copyright Protection:</strong> Software code, documentation, technical drawings, and other creative works are protected by copyright.</li>
            </ul>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">1.2 Patent Pending Notice</h3>
            <p className="text-muted-foreground mb-4">
              All Sea Forge™ products, documentation, and marketing materials bear the "Patent Pending" designation. This notice serves to inform the public that patent applications have been filed and that unauthorized use, reproduction, or commercialization of the technology may result in legal action upon patent issuance.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">1.3 Scope of Protection</h3>
            <p className="text-muted-foreground mb-4">
              PDI's intellectual property portfolio includes, but is not limited to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>AI prediction algorithms for motion compensation</li>
              <li>Hybrid damping system designs and configurations</li>
              <li>Wire-fed additive manufacturing processes</li>
              <li>Real-time quality monitoring and control systems</li>
              <li>Platform integration methodologies</li>
              <li>Proprietary materials formulations</li>
              <li>System calibration and optimization procedures</li>
            </ul>
          </div>

          {/* Confidentiality */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <FileText className="w-8 h-8 text-accent" />
              2. Confidentiality Requirements
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">2.1 Non-Disclosure Obligations</h3>
            <p className="text-muted-foreground mb-4">
              All individuals and entities with access to PDI's proprietary information are required to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Execute appropriate Non-Disclosure Agreements (NDAs) prior to receiving confidential information</li>
              <li>Maintain strict confidentiality of all proprietary information</li>
              <li>Use confidential information solely for authorized purposes</li>
              <li>Implement appropriate security measures to prevent unauthorized disclosure</li>
              <li>Return or destroy confidential information upon request or termination of the business relationship</li>
            </ul>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">2.2 Classification Levels</h3>
            <p className="text-muted-foreground mb-4">
              PDI classifies proprietary information according to sensitivity:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li><strong>Restricted:</strong> Highest sensitivity; access limited to essential personnel with specific authorization</li>
              <li><strong>Confidential:</strong> Sensitive business information requiring NDA protection</li>
              <li><strong>Internal Use Only:</strong> Information for internal business purposes not intended for public disclosure</li>
              <li><strong>Public:</strong> Information approved for public release</li>
            </ul>
          </div>

          {/* Third-Party IP */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Scale className="w-8 h-8 text-accent" />
              3. Respect for Third-Party Intellectual Property
            </h2>
            
            <p className="text-muted-foreground mb-4">
              PDI is committed to respecting the intellectual property rights of others. Our policies include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li><strong>Due Diligence:</strong> Conducting thorough IP clearance searches before developing new technologies</li>
              <li><strong>Licensing Compliance:</strong> Obtaining appropriate licenses for third-party technologies incorporated into our products</li>
              <li><strong>Attribution:</strong> Properly attributing third-party contributions and intellectual property</li>
              <li><strong>Infringement Avoidance:</strong> Implementing procedures to avoid inadvertent infringement of third-party rights</li>
            </ul>
          </div>

          {/* Export Controls */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Globe className="w-8 h-8 text-accent" />
              4. Export Control Compliance
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">4.1 ITAR Compliance</h3>
            <p className="text-muted-foreground mb-4">
              As a defense contractor, PDI complies with the International Traffic in Arms Regulations (ITAR) administered by the U.S. Department of State. Sea Forge™ technology and related technical data may be subject to ITAR export controls.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">4.2 EAR Compliance</h3>
            <p className="text-muted-foreground mb-4">
              PDI also complies with the Export Administration Regulations (EAR) administered by the U.S. Department of Commerce for dual-use technologies.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">4.3 Deemed Exports</h3>
            <p className="text-muted-foreground mb-4">
              PDI maintains strict controls over deemed exports, including the release of controlled technical data to foreign nationals within the United States.
            </p>
          </div>

          {/* Enforcement */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-accent" />
              5. Enforcement and Remedies
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">5.1 Monitoring and Detection</h3>
            <p className="text-muted-foreground mb-4">
              PDI actively monitors for potential infringement of our intellectual property rights and unauthorized disclosure of proprietary information.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">5.2 Legal Remedies</h3>
            <p className="text-muted-foreground mb-4">
              PDI reserves the right to pursue all available legal remedies against parties who:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Infringe upon PDI's patents, trademarks, copyrights, or trade secrets</li>
              <li>Breach confidentiality obligations</li>
              <li>Misappropriate proprietary information</li>
              <li>Violate export control regulations</li>
            </ul>
            <p className="text-muted-foreground mb-4">
              Remedies may include injunctive relief, monetary damages, attorney's fees, and criminal referral where appropriate.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">5.3 Reporting Violations</h3>
            <p className="text-muted-foreground mb-4">
              Suspected violations of this IP Policy or potential infringement should be reported immediately to:
            </p>
            <div className="bg-muted/30 p-6 rounded-sm mb-6">
              <p className="text-muted-foreground">
                <strong>Legal Department</strong><br />
                Poseidon Defense Industries LLC<br />
                828 Lane Allen Road, Ste 219<br />
                Lexington, KY 40504<br />
                Email: legal@PosDef.com<br />
                Phone: +1-857-386-0878
              </p>
            </div>
          </div>

          {/* Licensing */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6">6. Licensing Opportunities</h2>
            <p className="text-muted-foreground mb-4">
              PDI may consider licensing arrangements for Sea Forge™ technology under appropriate circumstances. Interested parties should contact our Business Development team to discuss potential licensing opportunities.
            </p>
            <p className="text-muted-foreground mb-4">
              All licensing arrangements are subject to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Execution of appropriate licensing agreements</li>
              <li>Compliance with export control requirements</li>
              <li>Security vetting and clearance requirements</li>
              <li>Technical capability assessments</li>
              <li>Alignment with PDI's strategic objectives</li>
            </ul>
          </div>

          {/* Policy Updates */}
          <div className="prose prose-lg max-w-none">
            <h2 className="font-display text-3xl font-bold mb-6">7. Policy Updates</h2>
            <p className="text-muted-foreground mb-4">
              This Intellectual Property Policy may be updated periodically to reflect changes in law, business practices, or PDI's intellectual property portfolio. Material changes will be communicated to affected parties.
            </p>
            <p className="text-muted-foreground mb-8">
              For questions regarding this policy, please contact our Legal Department at legal@PosDef.com.
            </p>
          </div>

          {/* Patent Notice */}
          <Card className="p-6 bg-accent/10 border-accent">
            <p className="text-center font-semibold text-accent">
              Sea Forge™ Revolutionary AI 3D Printing Technology — Patent Pending<br />
              <span className="text-sm font-normal text-muted-foreground">
                © 2025 Poseidon Defense Industries LLC. All Rights Reserved.
              </span>
            </p>
          </Card>
        </div>
      </section>
    </Layout>
  );
}
