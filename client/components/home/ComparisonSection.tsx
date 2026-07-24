import { CheckIcon } from "./CheckIcon";
import {
  LandingContainer,
  LandingSection,
  SECTION_STACK,
  SECTION_SUBTITLE,
  SECTION_TITLE,
  SectionHeader,
} from "./layout";

const SOLUTION_ITEMS = [
  "5-Page Responsive Design Architecture",
  "Core Brand Identity & Color System",
  "Full SEO Foundation & Meta Optimization",
];

const SKELETON_WIDTHS = ["w-[88%]", "w-full", "w-[95%]", "w-[78%]", "w-full"];

export function ComparisonSection() {
  return (
    <LandingSection>
      <LandingContainer className={SECTION_STACK}>
        <SectionHeader>
          <h2 className={SECTION_TITLE}>
            Clarity is just one simple paste away from messy client communication chaos.
          </h2>
          <p className={`${SECTION_SUBTITLE} max-w-[1102px]`}>
            Compare the messy, confusing client messages to the clean, professional project scopes created instantly by our tool. Stop struggling with unclear requests and start delivering work with perfect clarity and confidence.
          </p>
        </SectionHeader>

        <div className="flex flex-col lg:flex-row items-stretch gap-6 sm:gap-8 lg:gap-10 w-full max-w-[1214px] mx-auto">
          <div className="flex-1 bg-white/30 backdrop-blur-md border border-primary/20 rounded-2xl p-6 sm:p-8 flex flex-col gap-4 sm:gap-6 shadow-md hover:shadow-xl transition-shadow hover:scale-105 transform-gpu duration-300">
            <div className="self-start bg-primary text-white rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base font-normal">
              The Problem
            </div>
            <div className="flex flex-col gap-2 sm:gap-3">
              {SKELETON_WIDTHS.map((widthClass, i) => (
                <div key={i} className={`h-3 sm:h-4 rounded bg-[#FECACA] ${widthClass}`} />
              ))}
            </div>
            <p className="font-normal text-sm sm:text-base md:text-lg text-neutral-700 leading-6">
              "Umm, so the project... we need a few pages, maybe some SEO stuff? And can the logo be blue? Not too dark though. Let's start next week if you can! Budget is roughly $2k. Oh also, can we make it mobile friendly? My friend said it's important. And maybe add a contact form that looks nice.
            </p>
          </div>

          <div className="flex-1 bg-white/30 backdrop-blur-md border border-primary/20 rounded-2xl p-6 sm:p-8 flex flex-col gap-4 sm:gap-6 shadow-md hover:shadow-xl transition-shadow hover:scale-105 transform-gpu duration-300">
            <div className="self-start bg-primary text-white rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base font-normal">
              FlowixPro Solution
            </div>
            <div className="flex gap-4 sm:gap-5">
              <div className="w-1.5 rounded-full bg-[#1BBBD4] flex-shrink-0" />
              <div className="flex flex-col gap-3 sm:gap-4 min-w-0">
                <h3 className="font-semibold text-lg sm:text-xl md:text-2xl text-black leading-7 tracking-tight">
                  Project Scope: Web Development
                </h3>
                <div className="flex flex-col gap-2 sm:gap-3">
                  {SOLUTION_ITEMS.map((item) => (
                    <div key={item} className="flex items-start gap-2 sm:gap-3">
                      <CheckIcon color="#15803D" />
                      <span className="text-black text-base sm:text-lg md:text-xl leading-6 sm:leading-7 tracking-tight">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pt-1 sm:pt-2">
              <div className="flex flex-col gap-1 sm:gap-2">
                <span className="font-poppins font-medium text-neutral-700 text-sm">Timeline</span>
                <span className="font-poppins font-bold text-neutral-800 text-base sm:text-lg">4 Weeks (Oct 24)</span>
              </div>
              <div className="hidden sm:block w-px h-12 sm:h-16 bg-neutral-700" />
              <div className="flex flex-col gap-1 sm:gap-2">
                <span className="font-poppins font-medium text-neutral-700 text-sm">Est. Quote</span>
                <span className="font-poppins font-bold text-neutral-800 text-base sm:text-lg">$3,000 USD</span>
              </div>
            </div>
          </div>
        </div>
      </LandingContainer>
    </LandingSection>
  );
}
