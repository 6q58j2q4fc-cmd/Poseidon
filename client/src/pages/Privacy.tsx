import Layout from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Shield, Eye, Lock, Globe, Users, FileText, AlertTriangle } from "lucide-react";

export default function Privacy() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-16">
        <div className="container">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-lg text-secondary-foreground/90 max-w-3xl">
            Poseidon Defense Industries' commitment to protecting your privacy and personal information.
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
                <h2 className="font-display text-2xl font-bold mb-4">Privacy Commitment</h2>
                <p className="text-muted-foreground mb-4">
                  Poseidon Defense Industries LLC ("PDI," "Company," "we," "us," or "our") is committed to protecting your privacy and ensuring the security of your personal information. As a defense contractor handling sensitive information, we maintain rigorous data protection standards that exceed typical commercial requirements.
                </p>
                <p className="text-muted-foreground">
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website PosDef.com (the "Site"), interact with our services, or engage with us in any capacity.
                </p>
              </div>
            </div>
          </Card>

          <div className="prose prose-lg max-w-none">
            {/* Information Collection */}
            <h2 className="font-display text-3xl font-bold mb-6 flex items-center gap-3">
              <Eye className="w-8 h-8 text-accent" />
              1. Information We Collect
            </h2>
            
            <h3 className="font-display text-xl font-bold mt-8 mb-4">1.1 Information You Provide</h3>
            <p className="text-muted-foreground mb-4">
              We collect personal information that you voluntarily provide when you:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Complete contact forms or request information about our products and services</li>
              <li>Subscribe to newsletters, press releases, or marketing communications</li>
              <li>Apply for employment or contractor positions</li>
              <li>Register for events, webinars, or conferences</li>
              <li>Submit inquiries through our investor relations portal</li>
              <li>Engage in business development discussions</li>
              <li>Correspond with us via email, phone, mail, or other channels</li>
            </ul>
            <p className="text-muted-foreground mb-6">
              This information may include: name, email address, phone number, mailing address, company/organization name, job title, government agency affiliation, security clearance level (if voluntarily disclosed), and any other information you choose to provide.
            </p>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">1.2 Automatically Collected Information</h3>
            <p className="text-muted-foreground mb-4">
              When you access our Site, we automatically collect certain technical information, including:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Device information (type, operating system, browser type and version)</li>
              <li>IP address and approximate geographic location</li>
              <li>Pages visited, links clicked, and time spent on pages</li>
              <li>Referring website or source</li>
              <li>Date and time of access</li>
            </ul>

            <h3 className="font-display text-xl font-bold mt-8 mb-4">1.3 Cookies and Tracking Technologies</h3>
            <p className="text-muted-foreground mb-6">
              We use cookies, web beacons, and similar technologies to enhance your experience, analyze Site usage, and support our marketing efforts. For detailed information about our use of cookies, please see our Cookie Notice.
            </p>

            {/* Use of Information */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12 flex items-center gap-3">
              <FileText className="w-8 h-8 text-accent" />
              2. How We Use Your Information
            </h2>
            
            <p className="text-muted-foreground mb-4">
              We use collected information for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li><strong>Business Operations:</strong> To respond to inquiries, process requests, and facilitate business relationships</li>
              <li><strong>Communications:</strong> To send relevant information about our products, services, and company news (with your consent)</li>
              <li><strong>Employment:</strong> To evaluate job applications and manage the recruitment process</li>
              <li><strong>Site Improvement:</strong> To analyze usage patterns and improve Site functionality and user experience</li>
              <li><strong>Security:</strong> To protect against unauthorized access, fraud, and other security threats</li>
              <li><strong>Legal Compliance:</strong> To comply with applicable laws, regulations, and legal processes</li>
              <li><strong>Government Contracting:</strong> To support government contracting activities and compliance requirements</li>
            </ul>

            {/* Information Sharing */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12 flex items-center gap-3">
              <Users className="w-8 h-8 text-accent" />
              3. Information Sharing and Disclosure
            </h2>
            
            <p className="text-muted-foreground mb-4">
              We do not sell your personal information. We may share your information in the following circumstances:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li><strong>Service Providers:</strong> With trusted third-party vendors who perform services on our behalf (web hosting, analytics, email delivery) under contractual obligations to protect your information</li>
              <li><strong>Government Authorities:</strong> When required by law, subpoena, court order, or government investigation, or to protect national security interests</li>
              <li><strong>Business Partners:</strong> With business partners in connection with joint offerings or collaborative projects (with your consent)</li>
              <li><strong>Corporate Transactions:</strong> In connection with mergers, acquisitions, or asset sales, subject to confidentiality agreements</li>
              <li><strong>Legal Protection:</strong> To protect PDI's rights, property, or safety, or that of our employees, customers, or others</li>
            </ul>

            {/* Data Security */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12 flex items-center gap-3">
              <Lock className="w-8 h-8 text-accent" />
              4. Data Security
            </h2>
            
            <p className="text-muted-foreground mb-4">
              As a defense contractor, PDI implements robust security measures to protect your information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Encryption of data in transit and at rest using industry-standard protocols</li>
              <li>Access controls limiting data access to authorized personnel</li>
              <li>Regular security assessments and vulnerability testing</li>
              <li>Employee training on data protection and security awareness</li>
              <li>Incident response procedures for potential data breaches</li>
              <li>Compliance with NIST 800-171 and CMMC requirements for applicable data</li>
            </ul>
            <p className="text-muted-foreground mb-6">
              While we implement comprehensive security measures, no system can guarantee absolute security. We encourage you to take steps to protect your own information.
            </p>

            {/* Data Retention */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12">5. Data Retention</h2>
            <p className="text-muted-foreground mb-6">
              We retain personal information for as long as necessary to fulfill the purposes for which it was collected, comply with legal obligations, resolve disputes, and enforce our agreements. Retention periods vary based on the type of information and applicable legal requirements. When information is no longer needed, we securely delete or anonymize it.
            </p>

            {/* Your Rights */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12">6. Your Privacy Rights</h2>
            <p className="text-muted-foreground mb-4">
              Depending on your jurisdiction, you may have the following rights regarding your personal information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li><strong>Access:</strong> Request access to the personal information we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal retention requirements)</li>
              <li><strong>Portability:</strong> Request a copy of your information in a portable format</li>
              <li><strong>Opt-Out:</strong> Opt out of marketing communications at any time</li>
              <li><strong>Restriction:</strong> Request restriction of processing in certain circumstances</li>
            </ul>
            <p className="text-muted-foreground mb-6">
              To exercise these rights, please contact us using the information provided below. We will respond to requests within the timeframes required by applicable law.
            </p>

            {/* California Rights */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12">7. California Privacy Rights (CCPA/CPRA)</h2>
            <p className="text-muted-foreground mb-4">
              California residents have additional rights under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA):
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Right to know what personal information is collected, used, and shared</li>
              <li>Right to delete personal information (with certain exceptions)</li>
              <li>Right to opt-out of the sale or sharing of personal information</li>
              <li>Right to non-discrimination for exercising privacy rights</li>
              <li>Right to correct inaccurate personal information</li>
              <li>Right to limit use of sensitive personal information</li>
            </ul>
            <p className="text-muted-foreground mb-6">
              <strong>We do not sell personal information.</strong> To submit a request, contact us at privacy@PosDef.com or call +1-857-386-0878.
            </p>

            {/* International Transfers */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12 flex items-center gap-3">
              <Globe className="w-8 h-8 text-accent" />
              8. International Data Transfers
            </h2>
            <p className="text-muted-foreground mb-6">
              PDI is headquartered in the United States. If you access our Site from outside the United States, your information may be transferred to, stored, and processed in the United States where data protection laws may differ from those in your country. By using our Site, you consent to such transfers. We implement appropriate safeguards for international data transfers in compliance with applicable law.
            </p>

            {/* Government Contractors */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12 flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-accent" />
              9. Special Notice for Government Personnel
            </h2>
            <p className="text-muted-foreground mb-6">
              If you are a government employee or contractor, please be aware that information you provide may be subject to additional handling requirements under applicable government regulations. Do not submit classified information through this Site. For classified or sensitive government communications, please use appropriate secure channels.
            </p>

            {/* Children */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12">10. Children's Privacy</h2>
            <p className="text-muted-foreground mb-6">
              Our Site is not directed to individuals under 18 years of age. We do not knowingly collect personal information from children. If we become aware that we have collected information from a child, we will take steps to delete such information promptly.
            </p>

            {/* Updates */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12">11. Changes to This Policy</h2>
            <p className="text-muted-foreground mb-6">
              We may update this Privacy Policy periodically to reflect changes in our practices, technologies, legal requirements, or other factors. We will post the updated policy on this page with a revised "Last Updated" date. Material changes will be communicated through appropriate notice.
            </p>

            {/* Contact */}
            <h2 className="font-display text-3xl font-bold mb-6 mt-12">12. Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              For questions about this Privacy Policy, to exercise your privacy rights, or to raise privacy concerns:
            </p>
            <div className="bg-muted/30 p-6 rounded-sm mb-8">
              <p className="text-muted-foreground">
                <strong>Privacy Officer</strong><br />
                Poseidon Defense Industries LLC<br />
                828 Lane Allen Road, Ste 219<br />
                Lexington, KY 40504<br />
                Fayette County<br /><br />
                Email: privacy@PosDef.com<br />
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
