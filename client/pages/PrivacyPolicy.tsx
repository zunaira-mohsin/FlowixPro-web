import { useEffect } from "react";
import { Navbar, Footer } from "@/components/home";

export default function PrivacyPolicy(): JSX.Element {
  // Set page title for SEO
  useEffect(() => {
    document.title = "Privacy Policy – FlowixPro";
  }, []);

  return (
    <div className="min-h-screen font-poppins bg-[#F9FAFA]">
      <Navbar />
      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#0C1322] mb-6">Privacy Policy</h1>
        <section className="prose prose-sm sm:prose lg:prose-lg text-neutral-700 space-y-6">
          <p>
            Your privacy is important to us. This Privacy Policy explains how FlowixPro collects, uses, and
            discloses information when you use our website and services.
          </p>

          <h2 className="font-semibold">Information We Collect</h2>
          <p>
            We may collect personal information such as your name, email address, and usage data when you
            interact with our platform. This information is used to provide and improve our services.
          </p>
          <ul>
            <li>Contact information (name, email, phone)</li>
            <li>Account credentials (username, password hashes)</li>
            <li>Usage data (pages visited, actions taken)</li>
            <li>Technical data (IP address, browser type, device identifiers)</li>
          </ul>

          <h2 className="font-semibold">How We Use Your Information</h2>
          <p>
            Collected data helps us to personalize your experience, send updates, and respond to support
            inquiries. We do not sell your personal data to third parties.
          </p>
          <ul>
            <li>Provide and maintain the service</li>
            <li>Improve and develop new features</li>
            <li>Communicate updates, newsletters, and marketing (with consent)</li>
            <li>Security monitoring and fraud prevention</li>
          </ul>

          <h3 className="font-semibold">Legal Basis (for GDPR regions)</h3>
          <p>
            We process your data based on your consent, the necessity to perform a contract, and legitimate
            interests such as security and service improvement.
          </p>

          <h2 className="font-semibold">Cookies &amp; Tracking Technologies</h2>
          <p>
            Our site uses cookies to enhance functionality and analyze traffic. You can manage cookie
            preferences through your browser settings.
          </p>
          <ul>
            <li>Essential cookies – required for site operation</li>
            <li>Analytics cookies – help us understand usage patterns</li>
            <li>Marketing cookies – for targeted communications (with consent)</li>
          </ul>

          <h2>Data Security</h2>
          <p>
            We implement industry‑standard security measures to protect your information from unauthorized
            access.
          </p>

          <h2 className="font-semibold">Data Retention</h2>
          <p>
            Personal data is retained only as long as necessary to fulfil the purposes described in this
            policy, unless a longer retention period is required by law.
          </p>

          <h2 className="font-semibold">International Transfers</h2>
          <p>
            Your information may be transferred to and processed in countries outside your residence, which
            may have different data protection laws. We ensure appropriate safeguards are in place.
          </p>

          <h2>Your Rights</h2>
          <p>
            You have the right to access, correct, delete, or restrict the processing of your personal data.
            To exercise these rights, contact us at <a href="mailto:privacy@flowixpro.com">privacy@flowixpro.com</a>.
          </p>

          <h2>Children’s Privacy</h2>
          <p>
            Our services are not intended for children under 13, and we do not knowingly collect data from
            children.
          </p>

          <h2 className="font-semibold">Changes to This Policy</h2>
          <p>
            We may update this policy from time to time. Changes will be posted on this page with an updated
            revision date.
          </p>

          <p className="mt-8 text-sm text-neutral-500">Effective Date: June 2026</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
