import { DashboardMockup } from "./DashboardMockup";

const AVATARS = [
  "https://i.pravatar.cc/64?img=12",
  "https://i.pravatar.cc/64?img=32",
  "https://i.pravatar.cc/64?img=45",
  "https://i.pravatar.cc/64?img=56",
];

export function HeroSection() {
  return (
    <section className="bg-[#F9FAFA] py-8 md:py-12 lg:min-h-screen lg:py-4">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-7 lg:gap-9 lg:min-h-screen">
        <div className="flex flex-col gap-5 max-w-[560px] lg:pr-4 lg:pt-1">
          <div className="flex flex-col gap-3">
            <h1 className="font-poppins font-bold text-4xl md:text-[44px] xl:text-[52px] leading-[1.15] tracking-tight text-neutral-800">
              Instantly turn messy client messages into clear, professional{" "}
              <span className="text-brand-primary">project scopes</span>.
            </h1>
            <p className="font-poppins text-base md:text-lg text-neutral-600 leading-relaxed">
              Paste chaotic WhatsApp or Upwork messages and get a professional project breakdown in seconds. Stop guessing and start billing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <button className="flex items-center gap-2 bg-brand-primary text-white font-semibold text-base md:text-lg px-5 py-3.5 rounded-xl hover:bg-brand-primary/90 transition-colors font-poppins">
              Try FlowixPro Free
              <svg width="12" height="20" viewBox="0 0 12 20" fill="none">
                <path d="M1.775 20L0 18.225L8.225 10L0 1.775L1.775 0L11.775 10L1.775 20Z" fill="white"/>
              </svg>
            </button>
            <button className="flex items-center gap-2 border border-neutral-700 text-neutral-700 font-semibold text-base md:text-lg px-5 py-3.5 rounded-xl hover:bg-gray-50 transition-colors font-poppins">
              Live Demo
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {AVATARS.map((src, i) => (
                <div
                  key={src}
                  className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-white overflow-hidden"
                  style={{ zIndex: 4 - i }}
                >
                  <img
                    src={src}
                    alt="User avatar"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
            <span className="font-medium text-sm md:text-base text-black">Trusted by 5,000+ top-rated freelancers</span>
          </div>
        </div>

        <div className="w-full lg:w-auto lg:flex-shrink-0">
          <div className="w-full max-w-[520px] md:max-w-[560px] mx-auto lg:mx-0">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
