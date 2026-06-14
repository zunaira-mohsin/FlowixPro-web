import { useState } from "react";
import {
  LandingContainer,
  LandingSection,
  SECTION_STACK,
  SECTION_SUBTITLE,
  SECTION_TITLE,
  SectionHeader,
} from "./layout";

const DEFAULT_DEMO_TEXT =
  "Hey! I need a website like Amazon but way simpler and cheaper, can you do it?  Also maybe some logo work and I need a way to sell my PDF guides but I don't have a payment processor yet. I was thinking maybe we launch in two weeks? I'm on a tight budget but I want it to look super high-end and premium. Let me know what you need from me, I'm busy but can talk on WhatsApp later tonight maybe??";

export function DemoSection() {
  const [text, setText] = useState(DEFAULT_DEMO_TEXT);

  return (
    <LandingSection>
      <LandingContainer className={SECTION_STACK}>
        <SectionHeader>
          <h2 className={SECTION_TITLE}>
            Experience the magic of turning chaotic client messages into clear project scopes instantly.
          </h2>
          <p className={`${SECTION_SUBTITLE} max-w-[1102px]`}>
            Simply paste your own messy voice notes, rambling emails, or unclear requests below and watch our tool instantly transform them into professional, well-structured project scopes ready to use.
          </p>
        </SectionHeader>

        <div className="w-full max-w-[1185px] mx-auto">
          <div className="w-full rounded-2xl sm:rounded-3xl md:rounded-[40px] border border-[#1BBBD4] bg-white shadow-[0_0_27px_0_rgba(34,211,238,0.52)] p-5 sm:p-8 md:p-12 flex flex-col gap-4 sm:gap-6">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full text-neutral-800 text-sm sm:text-base md:text-lg leading-6 resize-none outline-none font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] bg-transparent min-h-[120px] sm:min-h-[100px]"
              rows={5}
            />
            <button className="self-stretch sm:self-end flex items-center justify-center gap-2 bg-brand-primary text-white font-semibold text-base sm:text-lg px-5 sm:px-6 py-3 rounded-xl hover:bg-brand-primary/90 transition-colors">
              <svg width="26" height="24" viewBox="0 0 26 24" fill="none" className="w-5 h-5 sm:w-6 sm:h-6">
                <path fillRule="evenodd" clipRule="evenodd" d="M18.3927 2.73394C20.1229 1.22395 22.7498 1.40223 24.2599 3.13238C25.7699 4.86254 25.5915 7.48942 23.8614 8.99957L7.85852 22.9673C6.12835 24.4774 3.50149 24.299 1.99133 22.5689C0.481184 20.8387 0.659613 18.2119 2.38977 16.7017L18.3927 2.73394ZM21.6964 5.36871C20.5338 4.037 18.5116 3.89961 17.1798 5.06207L15.1212 6.85894C13.7893 8.02144 13.6521 10.0436 14.8146 11.3755C15.9771 12.7075 17.9993 12.8447 19.3312 11.6822L21.3898 9.88531C22.7216 8.72278 22.8589 6.70061 21.6964 5.36871Z" fill="white"/>
                <path d="M19.5788 13.8948L20.7729 17.5827L23.9998 18.9474L20.7729 20.3121L19.5788 24L18.3847 20.3121L15.1577 18.9474L18.3847 17.5827L19.5788 13.8948Z" fill="white"/>
                <path d="M4.42105 2.52637L5.61514 6.21433L8.8421 7.579L5.61514 8.94367L4.42105 12.6316L3.22697 8.94367L0 7.579L3.22697 6.21433L4.42105 2.52637Z" fill="white"/>
                <path d="M10.737 0L11.5899 2.76597L13.8949 3.78947L11.5899 4.81298L10.737 7.57895L9.88408 4.81298L7.5791 3.78947L9.88408 2.76597L10.737 0Z" fill="white"/>
              </svg>
              Generate Scope
            </button>
          </div>
        </div>
      </LandingContainer>
    </LandingSection>
  );
}
