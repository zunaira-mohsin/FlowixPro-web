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
  ReviewsSection,
  BlogsSection,
  CTASection,
  Footer,
} from "@/components/home";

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
      <ReviewsSection />
      <BlogsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
