import { CheckIcon } from "./CheckIcon";

const SOLUTION_ITEMS = [
  "5-Page Responsive Design Architecture",
  "Core Brand Identity & Color System",
  "Full SEO Foundation & Meta Optimization",
];

export function ComparisonSection() {
  return (
    <section className="bg-[#F9FAFA] py-10 md:py-12 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6 max-w-[936px] mx-auto text-center">
          <h2 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-3xl md:text-[40px] text-[#0C1322] leading-snug tracking-tight">
            Clarity is just one simple paste away from messy client communication chaos.
          </h2>
          <p className="text-[#0C1322] text-lg md:text-2xl leading-relaxed tracking-tight max-w-[1102px]">
            Compare the messy, confusing client messages to the clean, professional project scopes created instantly by our tool. Stop struggling with unclear requests and start delivering work with perfect clarity and confidence.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-10 max-w-[1214px] mx-auto w-full">
          <div className="flex-1 border border-dashed border-[#B91C1C] rounded-xl p-6 flex flex-col gap-6">
            <div className="self-start bg-[#B91C1C] text-white rounded-full px-4 py-2 text-base font-normal">
              The Problem
            </div>
            <div className="flex flex-col gap-3">
              {[393, "full", 442, 353, "full"].map((w, i) => (
                <div
                  key={i}
                  className="h-4 rounded bg-[#FECACA]"
                  style={{ width: w === "full" ? "100%" : `${w}px`, maxWidth: "100%" }}
                />
              ))}
            </div>
            <p className="font-normal text-lg text-neutral-700 leading-6">
              "Umm, so the project... we need a few pages, maybe some SEO stuff? And can the logo be blue? Not too dark though. Let's start next week if you can! Budget is roughly $2k. Oh also, can we make it mobile friendly? My friend said it's important. And maybe add a contact form that looks nice.
            </p>
          </div>

          <div className="flex-1 border border-dashed border-[#1BBBD4] rounded-xl p-6 flex flex-col gap-6">
            <div className="self-start bg-[#1BBBD4] text-white rounded-full px-4 py-2 text-base font-normal">
              FlowixPro Solution
            </div>
            <div className="flex gap-5">
              <div className="w-1.5 rounded-full bg-[#1BBBD4] flex-shrink-0" />
              <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-2xl text-black leading-7 tracking-tight">Project Scope: Web Development</h3>
                <div className="flex flex-col gap-3">
                  {SOLUTION_ITEMS.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckIcon color="#15803D" />
                      <span className="text-black text-xl leading-7 tracking-tight">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-6 pt-2">
              <div className="flex flex-col gap-2">
                <span className="font-poppins font-medium text-neutral-700 text-sm">Timeline</span>
                <span className="font-poppins font-bold text-neutral-800 text-lg">4 Weeks (Oct 24)</span>
              </div>
              <div className="w-px h-16 bg-neutral-700" />
              <div className="flex flex-col gap-2">
                <span className="font-poppins font-medium text-neutral-700 text-sm">Est. Quote</span>
                <span className="font-poppins font-bold text-neutral-800 text-lg">$3,000 USD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
