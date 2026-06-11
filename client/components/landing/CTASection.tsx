export function CTASection() {
  return (
    <section className="bg-[#F9FAFA] py-10 md:py-12 lg:py-14 px-6 lg:px-16">
      <div className="max-w-[1292px] mx-auto bg-gradient-to-b from-white to-[rgba(162,243,255,0)] rounded-xl p-10 lg:p-16 flex items-center justify-center">
        <div className="max-w-[996px] flex flex-col items-center gap-9 text-center">
          <div className="flex flex-col gap-6">
            <h2 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-3xl md:text-[40px] text-[#0C1322] leading-snug tracking-tight max-w-[852px]">
              Ready to stop the chaos?
            </h2>
            <p className="text-[#0C1322] text-lg md:text-2xl leading-relaxed tracking-tight max-w-[946px]">
              Join 500+ freelancers using FlowixPro to scale their business with clarity.
            </p>
          </div>
          <button className="flex items-center gap-2 bg-brand-primary text-white font-semibold text-lg px-6 py-4 rounded-xl hover:bg-brand-primary/90 transition-colors font-poppins">
            Try FlowixPro Free
            <svg width="12" height="20" viewBox="0 0 12 20" fill="none">
              <path d="M1.775 20L0 18.225L8.225 10L0 1.775L1.775 0L11.775 10L1.775 20Z" fill="white"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
