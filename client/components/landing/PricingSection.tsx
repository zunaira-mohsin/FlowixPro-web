import {
  LandingContainer,
  LandingSection,
  SECTION_STACK,
  SECTION_SUBTITLE,
  SECTION_TITLE,
  SectionHeader,
} from "./layout";

function FeatureCheck({ variant }: { variant: "light" | "pro" }) {
  const isPro = variant === "pro";

  return (
    <div
      className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
        isPro ? "bg-brand-primary-light" : "bg-[#EBEFF0]"
      }`}
    >
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
        <path
          d="M7.84529 1.42682L2.92683 7.32897L0.188477 4.51237L1.14447 3.58293L2.85056 5.33776L6.82099 0.573242L7.84529 1.42682Z"
          fill={isPro ? "white" : "#B9BEC1"}
        />
      </svg>
    </div>
  );
}

const FREE_PLAN_FEATURES = [
  "5 AI Scopes per month",
  "Standard professional templates",
  "Markdown format export",
  "Basic project history & archives",
  "Community forum support",
  "Watermarked PDF exports",
  "Simple client message input",
  "Automatic requirement detection",
  "Access to core AI engine",
];

const PRO_PLAN_FEATURES = [
  "Unlimited AI Scopes",
  "Premium PDF export with branding",
  "Custom brand kits & templates",
  "Notion and Trello integration",
  "Priority AI processing queue",
  "Market rate & budget estimates",
  "Smart follow-up question generator",
  "Project timeline auto-suggestions",
  "Unlimited message history storage",
];

const AGENCY_FEATURES = [
  "Up to 5 team members",
  "Client approval & feedback portal",
  "White-labeled custom subdomain",
  "Full API access & integration",
  "Bulk import & export tools",
  "Dedicated account manager",
  "Team collaboration workspace",
  "Advanced analytics & reporting",
];

export function PricingSection() {
  return (
    <LandingSection>
      <LandingContainer className={SECTION_STACK}>
        <SectionHeader>
          <h2 className={SECTION_TITLE}>Simple and Transparent Pricing</h2>
          <p className={`${SECTION_SUBTITLE} max-w-[712px]`}>
            Choose the perfect plan that matches your freelance workload and project volume with complete transparency. Start with a free 7-day trial on Pro.
          </p>
        </SectionHeader>

        <div className="bg-white rounded-2xl sm:rounded-[32px] p-2 sm:p-3 flex flex-col lg:flex-row items-stretch gap-3 sm:gap-4 mx-auto w-full max-w-[976px]">
          <div className="flex-1 bg-brand-50 rounded-2xl sm:rounded-[30px] overflow-hidden flex flex-col">
            <div className="p-5 sm:p-6 md:p-8 flex flex-col gap-3 sm:gap-4">
              <p className="font-poppins font-semibold text-base text-[#1D2127] tracking-wide">Free Plan</p>
              <div className="flex items-baseline gap-2">
                <span className="font-poppins font-extrabold text-3xl sm:text-4xl text-[#1D2127]">$0</span>
                <div className="flex flex-col">
                  <span className="font-poppins text-xs text-[#B9BEC1]">per editor/month</span>
                  <span className="font-poppins text-xs text-[#B9BEC1]">billed monthly</span>
                </div>
              </div>
            </div>
            <div className="px-4 sm:px-6 pb-5 sm:pb-6 flex flex-col gap-6 sm:gap-9 flex-1">
              <div className="flex flex-col gap-3 flex-1">
                {FREE_PLAN_FEATURES.map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <FeatureCheck variant="light" />
                    <span className="font-poppins font-medium text-sm text-[#1D2127] leading-5">{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-3.5 sm:py-4 font-semibold text-base sm:text-lg text-brand-primary bg-[#F1EFFF] rounded-xl font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] hover:bg-brand-primary/10 transition-colors">
                Choose Plan
              </button>
            </div>
          </div>

          <div className="flex-1 bg-brand-primary rounded-2xl sm:rounded-[30px] overflow-hidden flex flex-col relative shadow-lg">
            <div className="p-5 sm:p-6 md:p-8 flex flex-col gap-3 sm:gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-poppins font-semibold text-base text-white tracking-wide">Pro Plan</p>
                <span className="bg-white text-brand-primary-light font-poppins font-medium text-xs px-2 py-1.5 rounded-lg tracking-wide">
                  Most Popular
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-poppins font-extrabold text-3xl sm:text-4xl text-white">$30</span>
                <div className="flex flex-col">
                  <span className="font-poppins text-xs text-[#B9BEC1]">per editor/month</span>
                  <span className="font-poppins text-xs text-[#B9BEC1]">billed monthly</span>
                </div>
              </div>
              <p className="font-poppins font-medium text-sm text-white/90">Free 7-day trial</p>
            </div>
            <div className="px-4 sm:px-6 pb-5 sm:pb-6 flex flex-col gap-6 sm:gap-9 flex-1">
              <div className="flex flex-col gap-3 flex-1">
                {PRO_PLAN_FEATURES.map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <FeatureCheck variant="pro" />
                    <span className="font-poppins font-medium text-sm text-white leading-5">{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-3.5 sm:py-4 font-semibold text-base sm:text-lg text-brand-primary bg-white rounded-xl font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] hover:bg-white/90 transition-colors">
                Start Free 7-Day Trial
              </button>
            </div>
          </div>

          <div className="flex-1 bg-brand-50 rounded-2xl sm:rounded-[30px] overflow-hidden flex flex-col">
            <div className="p-5 sm:p-6 md:p-8 flex flex-col gap-3 sm:gap-4">
              <p className="font-poppins font-semibold text-base text-[#1D2127] tracking-wide">Agency Plan</p>
              <div className="flex items-baseline gap-2">
                <span className="font-poppins font-extrabold text-3xl sm:text-4xl text-[#1D2127]">$60</span>
                <div className="flex flex-col">
                  <span className="font-poppins text-xs text-[#B9BEC1]">per editor/month</span>
                  <span className="font-poppins text-xs text-[#B9BEC1]">billed monthly</span>
                </div>
              </div>
            </div>
            <div className="px-4 sm:px-6 pb-5 sm:pb-6 flex flex-col gap-6 sm:gap-9 flex-1">
              <div className="flex flex-col gap-3 flex-1">
                {AGENCY_FEATURES.map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <FeatureCheck variant="light" />
                    <span className="font-poppins font-medium text-sm text-[#1D2127] leading-5">{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-3.5 sm:py-4 font-semibold text-base sm:text-lg text-brand-primary bg-[#F1EFFF] rounded-xl font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] hover:bg-brand-primary/10 transition-colors">
                Choose Plan
              </button>
            </div>
          </div>
        </div>
      </LandingContainer>
    </LandingSection>
  );
}
