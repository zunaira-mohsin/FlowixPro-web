import {
  Navbar,
  HeroSection,
  StatsSection,
  ProblemSection,
  ComparisonSection,
  DemoSection,
  HowItWorksSection,
  PricingSection,
  FeaturesSection,
  CTASection,
  Footer,
} from "@/components/landing";

export default function Index() {
  return (
    <div className="min-h-screen font-poppins">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ProblemSection />
      <ComparisonSection />
      <DemoSection />
      <HowItWorksSection />
      <PricingSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}
