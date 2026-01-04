import Layout from "@/components/Layout";

export default function Privacy() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-20">
        <div className="container">
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-secondary-foreground/80">Last Updated: January 1, 2025</p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-display text-2xl font-bold mb-4">Introduction</h2>
            <p className="text-muted-foreground mb-6">
              Poseidon Defense Industries LLC ("Company," "we," "us," or "our") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website PosDef.com (the "Site"), and describes your privacy rights and how the law protects you.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Information We Collect</h2>
            <h3 className="font-display text-xl font-bold mb-3 mt-6">Personal Data</h3>
            <p className="text-muted-foreground mb-4">
              We may collect personal identification information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Fill out forms on our Site (such as contact forms or information request forms)</li>
              <li>Subscribe to our newsletter or marketing communications</li>
              <li>Apply for employment opportunities</li>
              <li>Request information about our products or services</li>
              <li>Correspond with us via email, phone, or other communication channels</li>
            </ul>
            <p className="text-muted-foreground mb-6">
              This information may include your name, email address, phone number, company name, job title, mailing address, and any other information you choose to provide.
            </p>

            <h3 className="font-display text-xl font-bold mb-3 mt-6">Automatically Collected Information</h3>
            <p className="text-muted-foreground mb-6">
              When you visit our Site, we may automatically collect certain information about your device and your visit, including your IP address, browser type, operating system, referring URLs, pages viewed, links clicked, and the date and time of your visit. We may also collect information about how you interact with our Site using cookies and similar technologies.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">How We Use Your Information</h2>
            <p className="text-muted-foreground mb-4">
              We use the information we collect for various purposes, including to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li>Provide, operate, and maintain our Site</li>
              <li>Respond to your inquiries and fulfill your requests</li>
              <li>Send you marketing and promotional communications (with your consent)</li>
              <li>Process employment applications</li>
              <li>Improve our Site and user experience</li>
              <li>Analyze usage trends and preferences</li>
              <li>Protect against fraud and unauthorized access</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Information Sharing and Disclosure</h2>
            <p className="text-muted-foreground mb-4">
              We may share your personal information in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Service Providers:</strong> We may share your information with third-party vendors who perform services on our behalf, such as web hosting, data analysis, and email delivery.</li>
              <li><strong>Legal Requirements:</strong> We may disclose your information if required to do so by law or in response to valid requests by public authorities.</li>
              <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction.</li>
              <li><strong>With Your Consent:</strong> We may share your information with third parties when you have given us your consent to do so.</li>
            </ul>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Data Security</h2>
            <p className="text-muted-foreground mb-6">
              We implement appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Data Retention</h2>
            <p className="text-muted-foreground mb-6">
              We will retain your personal information only for as long as is necessary for the purposes set out in this Privacy Policy, unless a longer retention period is required or permitted by law. When we no longer need to use your information, we will take reasonable steps to remove it from our systems and records or take steps to anonymize it so that you can no longer be identified.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Your Privacy Rights</h2>
            <p className="text-muted-foreground mb-4">
              Depending on your location, you may have certain rights regarding your personal information, including:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Right to Access:</strong> You may request access to the personal information we hold about you.</li>
              <li><strong>Right to Rectification:</strong> You may request that we correct any inaccurate or incomplete personal information.</li>
              <li><strong>Right to Erasure:</strong> You may request that we delete your personal information in certain circumstances.</li>
              <li><strong>Right to Restrict Processing:</strong> You may request that we restrict the processing of your personal information.</li>
              <li><strong>Right to Data Portability:</strong> You may request to receive your personal information in a structured, commonly used format.</li>
              <li><strong>Right to Object:</strong> You may object to the processing of your personal information for direct marketing purposes.</li>
            </ul>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">California Privacy Rights</h2>
            <p className="text-muted-foreground mb-6">
              If you are a California resident, you may have additional rights under the California Consumer Privacy Act (CCPA), including the right to know what personal information we collect, the right to delete your personal information, and the right to opt-out of the sale of your personal information. We do not sell personal information.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">International Data Transfers</h2>
            <p className="text-muted-foreground mb-6">
              Your information may be transferred to, and maintained on, computers located outside of your state, province, country, or other governmental jurisdiction where the data protection laws may differ from those of your jurisdiction. If you are located outside the United States and choose to provide information to us, please note that we transfer the data to the United States and process it there.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Children's Privacy</h2>
            <p className="text-muted-foreground mb-6">
              Our Site is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe that your child has provided us with personal information, please contact us so that we can take appropriate action.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Changes to This Privacy Policy</h2>
            <p className="text-muted-foreground mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date. You are advised to review this Privacy Policy periodically for any changes.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us at:
            </p>
            <div className="bg-muted/30 p-6 rounded-sm text-muted-foreground">
              <p className="font-semibold">Poseidon Defense Industries LLC</p>
              <p>828 Lane Allen Road, Ste 219</p>
              <p>Lexington, KY 40504</p>
              <p>Fayette County</p>
              <p className="mt-4">Email: privacy@PosDef.com</p>
              <p>Phone: +1-857-386-0878</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
