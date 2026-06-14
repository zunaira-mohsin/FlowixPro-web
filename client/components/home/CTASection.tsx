import { LANDING_CONTAINER, LANDING_SECTION, SECTION_SUBTITLE, SECTION_TITLE } from "./layout";

export function CTASection() {
  return (
    <section className={`${LANDING_SECTION} px-0`}>
      <div className={`${LANDING_CONTAINER} max-w-[1292px] bg-gradient-to-b from-white to-[rgba(162,243,255,0)] rounded-xl p-6 sm:p-10 lg:p-16 flex items-center justify-center`}>
        <div className="w-full max-w-[996px] flex flex-col items-center gap-6 sm:gap-8 lg:gap-9 text-center">
          <div className="flex flex-col gap-4 sm:gap-6">
            <h2 className={`${SECTION_TITLE} max-w-[852px]`}>Ready to stop the chaos?</h2>
            <p className={`${SECTION_SUBTITLE} max-w-[946px]`}>
              Join 500+ freelancers using FlowixPro to scale their business with clarity.
            </p>
          </div>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-primary text-white font-semibold text-base sm:text-lg px-6 py-3.5 sm:py-4 rounded-xl hover:bg-brand-primary/90 transition-colors font-poppins">
            Try FlowixPro Free
            <svg width="8" height="14" viewBox="0 0 12 20" fill="none" className="shrink-0">
              <path d="M1.775 20L0 18.225L8.225 10L0 1.775L1.775 0L11.775 10L1.775 20Z" fill="white"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
