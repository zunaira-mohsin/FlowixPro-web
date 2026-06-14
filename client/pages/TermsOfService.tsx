import { useEffect } from "react";
import { Navbar, Footer } from "@/components/home";

export default function TermsOfService(): JSX.Element {
  // Set page title for SEO
  useEffect(() => {
    document.title = "Terms of Service – FlowixPro";
  }, []);

  return (
    <div className="min-h-screen font-poppins bg-[#F9FAFA]">
      <Navbar />
      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#0C1322] mb-6">Terms of Service</h1>
        <section className="prose prose-sm sm:prose lg:prose-lg text-neutral-700 space-y-6">
          <p>Welcome to FlowixPro. By accessing or using our services, you agree to be bound by these Terms of Service ("Terms"). Please read them carefully.</p>

          <h2 className="font-semibold">Use of Service</h2>
          <p>You may use the service only in compliance with all applicable laws and these Terms. You must not misuse the service, interfere with its operation, or engage in any activity that could harm other users.</p>

          <h2 className="font-semibold">Intellectual Property</h2>
          <p>All content, trademarks, logos, and other intellectual property rights related to FlowixPro are the exclusive property of FlowixPro unless otherwise stated. You may not copy, modify, distribute, or create derivative works without our prior written consent.</p>

          <h2 className="font-semibold">User Obligations</h2>
          <ul>
            <li>Provide accurate information when creating an account.</li>
            <li>Maintain the confidentiality of your account credentials.</li>
            <li>Promptly notify us of any unauthorized use of your account.</li>
          </ul>

          <h2 className="font-semibold">Limitation of Liability</h2>
          <p>To the fullest extent permitted by law, FlowixPro shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or relating to your use of the service.</p>

          <h2 className="font-semibold">Dispute Resolution</h2>
          <p>Any disputes arising from these Terms will be resolved through binding arbitration in accordance with the rules of the American Arbitration Association, unless both parties agree to a different method.</p>

          <h2 className="font-semibold">Governing Law</h2>
          <p>These Terms are governed by and construed in accordance with the laws of the jurisdiction where FlowixPro operates, without regard to conflict of law principles.</p>

          <h2 className="font-semibold">Changes to Terms</h2>
          <p>We may modify these Terms at any time. Changes will be posted on this page with an updated revision date. Continued use of the service after changes indicates acceptance of the new Terms.</p>

          <h2 className="font-semibold">Contact Information</h2>
          <p>If you have any questions about these Terms, please contact us at <a href="mailto:terms@flowixpro.com">terms@flowixpro.com</a>.</p>

          <p className="mt-8 text-sm text-neutral-500">Effective Date: June 2026</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
