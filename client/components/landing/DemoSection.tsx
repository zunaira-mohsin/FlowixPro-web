import { useState } from "react";

const DEFAULT_DEMO_TEXT =
  "Hey! I need a website like Amazon but way simpler and cheaper, can you do it?  Also maybe some logo work and I need a way to sell my PDF guides but I don't have a payment processor yet. I was thinking maybe we launch in two weeks? I'm on a tight budget but I want it to look super high-end and premium. Let me know what you need from me, I'm busy but can talk on WhatsApp later tonight maybe??";

export function DemoSection() {
  const [text, setText] = useState(DEFAULT_DEMO_TEXT);

  return (
    <section className="bg-[#F9FAFA] py-10 md:py-12 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6 max-w-[936px] mx-auto text-center">
          <h2 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-3xl md:text-[40px] text-[#0C1322] leading-snug tracking-tight">
            Experience the magic of turning chaotic client messages into clear project scopes instantly.
          </h2>
          <p className="text-[#0C1322] text-lg md:text-2xl leading-relaxed tracking-tight max-w-[1102px]">
            Simply paste your own messy voice notes, rambling emails, or unclear requests below and watch our tool instantly transform them into professional, well-structured project scopes ready to use.
          </p>
        </div>

        <div className="max-w-[1185px] mx-auto w-full relative">
          <div className="w-full rounded-[40px] border border-[#1BBBD4] bg-white shadow-[0_0_27px_0_rgba(34,211,238,0.52)] p-8 md:p-12 pb-20 relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full text-neutral-800 text-base md:text-lg leading-6 resize-none outline-none font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] bg-transparent min-h-[100px]"
              rows={5}
            />
            <button className="absolute bottom-6 right-6 flex items-center gap-2 bg-brand-primary text-white font-semibold text-lg px-6 py-3 rounded-xl hover:bg-brand-primary/90 transition-colors">
              <svg width="26" height="24" viewBox="0 0 26 24" fill="none">
                <path fillRule="evenodd" clipRule="evenodd" d="M18.3927 2.73394C20.1229 1.22395 22.7498 1.40223 24.2599 3.13238C25.7699 4.86254 25.5915 7.48942 23.8614 8.99957L7.85852 22.9673C6.12835 24.4774 3.50149 24.299 1.99133 22.5689C0.481184 20.8387 0.659613 18.2119 2.38977 16.7017L18.3927 2.73394ZM21.6964 5.36871C20.5338 4.037 18.5116 3.89961 17.1798 5.06207L15.1212 6.85894C13.7893 8.02144 13.6521 10.0436 14.8146 11.3755C15.9771 12.7075 17.9993 12.8447 19.3312 11.6822L21.3898 9.88531C22.7216 8.72278 22.8589 6.70061 21.6964 5.36871Z" fill="white"/>
                <path d="M19.5788 13.8948L20.7729 17.5827L23.9998 18.9474L20.7729 20.3121L19.5788 24L18.3847 20.3121L15.1577 18.9474L18.3847 17.5827L19.5788 13.8948Z" fill="white"/>
                <path d="M4.42105 2.52637L5.61514 6.21433L8.8421 7.579L5.61514 8.94367L4.42105 12.6316L3.22697 8.94367L0 7.579L3.22697 6.21433L4.42105 2.52637Z" fill="white"/>
                <path d="M10.737 0L11.5899 2.76597L13.8949 3.78947L11.5899 4.81298L10.737 7.57895L9.88408 4.81298L7.5791 3.78947L9.88408 2.76597L10.737 0Z" fill="white"/>
              </svg>
              Generate Scope
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
