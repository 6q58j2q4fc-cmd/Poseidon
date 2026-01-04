import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Shield, Users, FileCheck, AlertTriangle, Building2, Scale, Lock, Globe, Briefcase, Heart } from "lucide-react";

export default function Policies() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-16">
        <div className="container">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">General Policies & Procedures</h1>
          <p className="text-lg text-secondary-foreground/90 max-w-3xl">
            Corporate governance, ethics, and operational standards guiding Poseidon Defense Industries' business conduct.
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
              <Building2 className="w-8 h-8 text-accent flex-shrink-0" />
              <div>
                <h2 className="font-display text-2xl font-bold mb-4">Corporate Governance Statement</h2>
                <p className="text-muted-foreground mb-4">
                  Poseidon Defense Industries LLC ("PDI") is committed to maintaining the highest standards of corporate governance, ethical conduct, and regulatory compliance. These General Policies and Procedures establish the framework for responsible business operations and reflect our commitment to integrity, transparency, and accountability.
                </p>
                <p className="text-muted-foreground">
                  All employees, officers, directors, contractors, and business partners are expected to understand and comply with these policies.
                </p>
              </div>
            </div>
          </Card>

          {/* Code of Ethics */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Scale className="w-8 h-8 text-accent" />
              1. Code of Business Ethics and Conduct
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">1.1 Ethical Standards</h3>
            <p className="text-muted-foreground mb-4">
              PDI conducts all business activities with honesty, integrity, and in compliance with applicable laws and regulations. Our ethical standards include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li><strong>Honesty:</strong> Truthful and accurate representation in all business dealings</li>
              <li><strong>Integrity:</strong> Adherence to moral and ethical principles in all circumstances</li>
              <li><strong>Fairness:</strong> Equitable treatment of all stakeholders</li>
              <li><strong>Respect:</strong> Dignity and respect for all individuals</li>
              <li><strong>Accountability:</strong> Responsibility for actions and decisions</li>
            </ul>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">1.2 Conflicts of Interest</h3>
            <p className="text-muted-foreground mb-4">
              Employees and representatives must avoid situations where personal interests conflict with PDI's interests. All potential conflicts must be disclosed to management and resolved appropriately.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">1.3 Anti-Corruption and Anti-Bribery</h3>
            <p className="text-muted-foreground mb-4">
              PDI strictly prohibits bribery, kickbacks, and corrupt practices in any form. We comply with the U.S. Foreign Corrupt Practices Act (FCPA) and all applicable anti-corruption laws.
            </p>
          </div>

          {/* Government Contracting */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Shield className="w-8 h-8 text-accent" />
              2. Government Contracting Compliance
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">2.1 Federal Acquisition Regulations</h3>
            <p className="text-muted-foreground mb-4">
              PDI complies with all applicable Federal Acquisition Regulations (FAR) and Defense Federal Acquisition Regulation Supplement (DFARS) requirements in government contracting activities.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">2.2 Procurement Integrity</h3>
            <p className="text-muted-foreground mb-4">
              We maintain strict procurement integrity in all government contracting activities, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Prohibition on obtaining or disclosing contractor bid or proposal information</li>
              <li>Prohibition on obtaining or disclosing source selection information</li>
              <li>Compliance with organizational conflict of interest requirements</li>
              <li>Accurate cost and pricing data submissions</li>
            </ul>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">2.3 Truthful Cost or Pricing Data</h3>
            <p className="text-muted-foreground mb-4">
              PDI certifies the accuracy, completeness, and currency of cost or pricing data submitted in connection with government contracts as required by the Truth in Negotiations Act (TINA).
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">2.4 Small Business Subcontracting</h3>
            <p className="text-muted-foreground mb-4">
              PDI supports small business participation in government contracting and maintains small business subcontracting plans in compliance with applicable requirements.
            </p>
          </div>

          {/* Security */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Lock className="w-8 h-8 text-accent" />
              3. Security Policies
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">3.1 Facility Security</h3>
            <p className="text-muted-foreground mb-4">
              PDI maintains appropriate physical security measures to protect personnel, facilities, and assets. Access to PDI facilities is controlled and monitored.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">3.2 Information Security</h3>
            <p className="text-muted-foreground mb-4">
              We implement comprehensive information security controls to protect sensitive data, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Access controls and authentication requirements</li>
              <li>Encryption of sensitive data in transit and at rest</li>
              <li>Regular security assessments and penetration testing</li>
              <li>Incident response and breach notification procedures</li>
              <li>Employee security awareness training</li>
            </ul>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">3.3 Cybersecurity</h3>
            <p className="text-muted-foreground mb-4">
              PDI complies with NIST 800-171 requirements for protecting Controlled Unclassified Information (CUI) and is committed to achieving Cybersecurity Maturity Model Certification (CMMC) compliance.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">3.4 Personnel Security</h3>
            <p className="text-muted-foreground mb-4">
              Employees with access to classified or sensitive information undergo appropriate background investigations and maintain required security clearances.
            </p>
          </div>

          {/* Export Compliance */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Globe className="w-8 h-8 text-accent" />
              4. Export Compliance Program
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">4.1 ITAR Compliance</h3>
            <p className="text-muted-foreground mb-4">
              PDI is registered with the U.S. Department of State Directorate of Defense Trade Controls (DDTC) and complies with the International Traffic in Arms Regulations (ITAR) for defense articles and services.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">4.2 EAR Compliance</h3>
            <p className="text-muted-foreground mb-4">
              We comply with the Export Administration Regulations (EAR) administered by the Bureau of Industry and Security (BIS) for dual-use items.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">4.3 Sanctions Compliance</h3>
            <p className="text-muted-foreground mb-4">
              PDI complies with economic sanctions administered by the Office of Foreign Assets Control (OFAC) and does not engage in prohibited transactions with sanctioned parties or countries.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">4.4 Export Screening</h3>
            <p className="text-muted-foreground mb-4">
              All transactions involving foreign parties are screened against applicable denied party lists and restricted entity lists.
            </p>
          </div>

          {/* Employment */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Users className="w-8 h-8 text-accent" />
              5. Employment Policies
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">5.1 Equal Employment Opportunity</h3>
            <p className="text-muted-foreground mb-4">
              PDI is an equal opportunity employer. We do not discriminate on the basis of race, color, religion, sex, national origin, age, disability, genetic information, veteran status, or any other protected characteristic.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">5.2 Harassment-Free Workplace</h3>
            <p className="text-muted-foreground mb-4">
              PDI maintains a workplace free from harassment, including sexual harassment. All complaints are investigated promptly and appropriate corrective action is taken.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">5.3 Workplace Safety</h3>
            <p className="text-muted-foreground mb-4">
              We are committed to providing a safe and healthy work environment in compliance with OSHA and applicable safety regulations.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">5.4 Drug-Free Workplace</h3>
            <p className="text-muted-foreground mb-4">
              PDI maintains a drug-free workplace in compliance with the Drug-Free Workplace Act and applicable regulations for government contractors.
            </p>
          </div>

          {/* Quality */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <FileCheck className="w-8 h-8 text-accent" />
              6. Quality Management
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">6.1 Quality Policy</h3>
            <p className="text-muted-foreground mb-4">
              PDI is committed to delivering products and services that meet or exceed customer requirements and applicable standards. Our quality management system is designed to ensure consistent quality and continuous improvement.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">6.2 Quality Standards</h3>
            <p className="text-muted-foreground mb-4">
              We maintain quality management systems aligned with:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>ISO 9001:2015 Quality Management Systems</li>
              <li>AS9100D Aerospace Quality Management Systems</li>
              <li>Applicable military specifications and standards</li>
            </ul>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">6.3 Counterfeit Parts Prevention</h3>
            <p className="text-muted-foreground mb-4">
              PDI implements counterfeit parts prevention procedures in compliance with DFARS requirements to ensure the authenticity and reliability of components used in our products.
            </p>
          </div>

          {/* Environmental */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Heart className="w-8 h-8 text-accent" />
              7. Environmental, Health & Safety
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">7.1 Environmental Compliance</h3>
            <p className="text-muted-foreground mb-4">
              PDI complies with all applicable environmental laws and regulations and is committed to minimizing our environmental impact through responsible business practices.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">7.2 Sustainability</h3>
            <p className="text-muted-foreground mb-4">
              We incorporate sustainability considerations into our operations and product development, including energy efficiency, waste reduction, and responsible materials sourcing.
            </p>
          </div>

          {/* Reporting */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-accent" />
              8. Reporting and Whistleblower Protection
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">8.1 Reporting Violations</h3>
            <p className="text-muted-foreground mb-4">
              Employees and stakeholders are encouraged to report suspected violations of law, regulation, or company policy. Reports may be made to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Direct supervisors or management</li>
              <li>Human Resources Department</li>
              <li>Legal/Compliance Department</li>
              <li>Ethics Hotline (anonymous reporting available)</li>
            </ul>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">8.2 Non-Retaliation</h3>
            <p className="text-muted-foreground mb-4">
              PDI prohibits retaliation against any individual who reports suspected violations in good faith. Retaliation will result in disciplinary action up to and including termination.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">8.3 Investigation Process</h3>
            <p className="text-muted-foreground mb-4">
              All reports of suspected violations are investigated promptly and thoroughly. Appropriate corrective action is taken based on investigation findings.
            </p>
          </div>

          {/* Supplier Requirements */}
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-accent" />
              9. Supplier and Partner Requirements
            </h2>
            
            <p className="text-muted-foreground mb-4">
              PDI expects suppliers and business partners to maintain ethical standards and compliance programs consistent with our own. Key requirements include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Compliance with applicable laws and regulations</li>
              <li>Ethical business practices and anti-corruption compliance</li>
              <li>Appropriate quality management systems</li>
              <li>Information security and data protection measures</li>
              <li>Export control compliance</li>
              <li>Respect for human rights and fair labor practices</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="prose prose-lg max-w-none">
            <h2 className="font-display text-3xl font-bold mb-6">10. Contact Information</h2>
            <p className="text-muted-foreground mb-4">
              For questions regarding these policies or to report concerns:
            </p>
            <div className="bg-muted/30 p-6 rounded-sm mb-8">
              <p className="text-muted-foreground">
                <strong>Compliance Department</strong><br />
                Poseidon Defense Industries LLC<br />
                828 Lane Allen Road, Ste 219<br />
                Lexington, KY 40504<br />
                Email: compliance@PosDef.com<br />
                Phone: +1-857-386-0878
              </p>
            </div>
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
