import { DashboardMockup } from "./DashboardMockup";
import { Typewriter } from "./Typewriter";
import { LANDING_CONTAINER } from "./layout";
import { CountUp } from "./CountUp";

const AVATARS = [
  "https://i.pravatar.cc/64?img=12",
  "https://i.pravatar.cc/64?img=32",
  "https://i.pravatar.cc/64?img=45",
  "https://i.pravatar.cc/64?img=56",
];

export function HeroSection() {
  return (
    <section className="bg-[#F9FAFA] py-4 sm:py-10 md:py-12 xl:py-16 animate-fade-up">
      <div className={`${LANDING_CONTAINER} flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8 md:gap-10 lg:gap-12 xl:gap-16`}
      >
        <div className="flex flex-col gap-5 w-full lg:flex-1 lg:max-w-[560px] xl:max-w-[600px] text-center lg:text-left items-center lg:items-stretch">
          <div className="flex flex-col gap-3 w-full">
            <h1 className="font-poppins font-bold text-[1.75rem] sm:text-3xl md:text-4xl lg:text-[44px] xl:text-[52px] leading-[1] sm:leading-[1] md:leading-[1] lg:leading-[1] tracking-tight text-neutral-800">
              Instantly Turn Messy Client Messages Into Clear, Professional <Typewriter words={["Project Scopes", "Project Proposals", "Project Plans"]} className="text-brand-primary" />
            </h1>
            <p className="font-poppins text-sm sm:text-base md:text-lg text-neutral-600 leading-relaxed">
              Paste chaotic WhatsApp or Upwork messages and get a professional project breakdown in seconds. Stop guessing and start billing.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5 w-full max-w-md sm:max-w-none mx-auto lg:mx-0">
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-primary text-white font-semibold text-sm sm:text-base md:text-lg px-5 py-3 sm:py-3.5 rounded-xl hover:bg-brand-primary/90 transition-all duration-300 hover:scale-[1.02] font-poppins">
              Try FlowixPro Free
              <svg width="8" height="14" viewBox="0 0 12 20" fill="none" className="shrink-0">
                <path d="M1.775 20L0 18.225L8.225 10L0 1.775L1.775 0L11.775 10L1.775 20Z" fill="white" />
              </svg>
            </button>
            <button className="w-full sm:w-auto flex items-center justify-center gap-2 border border-neutral-700 text-neutral-700 font-semibold text-sm sm:text-base md:text-lg px-5 py-3 sm:py-3.5 rounded-xl hover:bg-neutral-50 transition-all duration-300 hover:scale-[1.02] font-poppins">
              Live Demo
            </button>
          </div>

          <div className="flex flex-col items-center sm:flex-row sm:items-center sm:justify-center lg:items-start lg:justify-start gap-3 w-full">
            <div className="flex -space-x-2 justify-center lg:justify-start">
              {AVATARS.map((src, i) => (
                <div key={src} className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-white overflow-hidden" style={{ zIndex: 4 - i }}>
                  <img src={src} alt="User avatar" className="h-full w-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
            <span className="font-medium text-sm md:text-base text-black">
              Trusted by <CountUp end={5000} suffix="+" duration={5000} /> top-rated freelancers
            </span>
          </div>
        </div>

        <div className="w-full lg:flex-1 lg:max-w-[520px] xl:max-w-[560px] mx-auto lg:mx-0">
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}


