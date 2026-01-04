import Layout from "@/components/Layout";
import { Link } from "wouter";

export default function Cookies() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-secondary text-secondary-foreground py-20">
        <div className="container">
          <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Cookie Notice</h1>
          <p className="text-secondary-foreground/80">Last Updated: January 1, 2025</p>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-display text-2xl font-bold mb-4">What Are Cookies?</h2>
            <p className="text-muted-foreground mb-6">
              Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently, provide a better user experience, and provide information to website owners. Cookies allow websites to recognize your device and remember information about your visit, such as your preferred language and other settings.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">How We Use Cookies</h2>
            <p className="text-muted-foreground mb-4">
              Poseidon Defense Industries LLC uses cookies and similar technologies on our website PosDef.com for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Essential Cookies:</strong> These cookies are necessary for the website to function properly. They enable basic functions like page navigation and access to secure areas of the website. The website cannot function properly without these cookies.</li>
              <li><strong>Analytics Cookies:</strong> These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website and your experience.</li>
              <li><strong>Functional Cookies:</strong> These cookies enable the website to provide enhanced functionality and personalization. They may be set by us or by third-party providers whose services we have added to our pages.</li>
              <li><strong>Marketing Cookies:</strong> These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant advertisements on other sites.</li>
            </ul>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Types of Cookies We Use</h2>
            
            <h3 className="font-display text-xl font-bold mb-3 mt-6">Strictly Necessary Cookies</h3>
            <div className="bg-muted/30 p-4 rounded-sm mb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 font-semibold">Cookie Name</th>
                    <th className="text-left py-2 font-semibold">Purpose</th>
                    <th className="text-left py-2 font-semibold">Duration</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-border/50">
                    <td className="py-2">session_id</td>
                    <td className="py-2">Maintains user session state</td>
                    <td className="py-2">Session</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-2">csrf_token</td>
                    <td className="py-2">Security token for form submissions</td>
                    <td className="py-2">Session</td>
                  </tr>
                  <tr>
                    <td className="py-2">cookie_consent</td>
                    <td className="py-2">Stores cookie consent preferences</td>
                    <td className="py-2">1 year</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="font-display text-xl font-bold mb-3 mt-6">Analytics Cookies</h3>
            <div className="bg-muted/30 p-4 rounded-sm mb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 font-semibold">Cookie Name</th>
                    <th className="text-left py-2 font-semibold">Purpose</th>
                    <th className="text-left py-2 font-semibold">Duration</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-border/50">
                    <td className="py-2">_ga</td>
                    <td className="py-2">Google Analytics - distinguishes users</td>
                    <td className="py-2">2 years</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-2">_gid</td>
                    <td className="py-2">Google Analytics - distinguishes users</td>
                    <td className="py-2">24 hours</td>
                  </tr>
                  <tr>
                    <td className="py-2">_gat</td>
                    <td className="py-2">Google Analytics - throttles request rate</td>
                    <td className="py-2">1 minute</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Managing Cookies</h2>
            <p className="text-muted-foreground mb-4">
              Most web browsers allow you to control cookies through their settings preferences. However, if you limit the ability of websites to set cookies, you may worsen your overall user experience, since it will no longer be personalized to you. It may also stop you from saving customized settings like login information.
            </p>
            <p className="text-muted-foreground mb-4">
              You can manage your cookie preferences in the following ways:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><strong>Browser Settings:</strong> You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.</li>
              <li><strong>Third-Party Tools:</strong> You can opt out of certain third-party cookies using tools provided by industry groups such as the Digital Advertising Alliance (DAA) or the Network Advertising Initiative (NAI).</li>
            </ul>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Browser-Specific Instructions</h2>
            <p className="text-muted-foreground mb-4">
              To manage cookies in your browser, please refer to the following resources:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground mb-6 space-y-2">
              <li><a href="https://support.google.com/chrome/answer/95647" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
              <li><a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
              <li><a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Apple Safari</a></li>
              <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" className="text-accent hover:underline" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
            </ul>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Do Not Track Signals</h2>
            <p className="text-muted-foreground mb-6">
              Some browsers include a "Do Not Track" (DNT) feature that signals to websites that you do not want to have your online activity tracked. Currently, there is no uniform standard for how companies should respond to DNT signals. At this time, we do not respond to DNT browser signals or headers.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Updates to This Cookie Notice</h2>
            <p className="text-muted-foreground mb-6">
              We may update this Cookie Notice from time to time to reflect changes in technology, law, our business operations, or any other reason we determine is necessary or appropriate. When we make changes, we will revise the "Last Updated" date at the top of this notice. We encourage you to periodically review this Cookie Notice to stay informed about our use of cookies.
            </p>

            <h2 className="font-display text-2xl font-bold mb-4 mt-8">Contact Us</h2>
            <p className="text-muted-foreground mb-4">
              If you have any questions about our use of cookies or this Cookie Notice, please contact us at:
            </p>
            <div className="bg-muted/30 p-6 rounded-sm text-muted-foreground">
              <p className="font-semibold">Poseidon Defense Industries LLC</p>
              <p>828 Lane Allen Road, Ste 219</p>
              <p>Lexington, KY 40504</p>
              <p>Fayette County</p>
              <p className="mt-4">Email: privacy@PosDef.com</p>
              <p>Phone: +1-857-386-0878</p>
            </div>

            <div className="mt-8 p-6 bg-muted/30 border border-border rounded-sm">
              <p className="text-sm text-muted-foreground">
                For more information about how we handle your personal data, please see our{" "}
                <Link href="/privacy">
                  <a className="text-accent hover:underline">Privacy Policy</a>
                </Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
