import {
  LandingContainer,
  LandingSection,
  SECTION_STACK,
  SECTION_SUBTITLE,
  SECTION_TITLE,
  SectionHeader,
} from "./layout";

const MESSAGES = [
  {
    source: "WhatsApp",
    time: "10:42 AM",
    text: '"Hey man, just thinking about the app... maybe we add a login? But like, also social media icons. Oh, and can we make the button pop more? Budget is flexible but don\'t go crazy."',
  },
  {
    source: "Upwork Message",
    time: "10:42 AM",
    text: '"Hi, I need a website. It should be fast. 3 pages maybe? Or 10? I don\'t know. Also needs to work on mobile. Send me a quote by tonight please. Thanks."',
  },
  {
    source: "Client Email",
    time: "10:42 AM",
    text: '"RE: PROJECT UPDATE. Attached is the logo. Can you redo the colors to be more \'professional\'? Also, my cousin says we need a forum. Can we add that? No rush but need it by Monday."',
  },
];

export function ProblemSection() {
  return (
    <LandingSection>
      <LandingContainer className={SECTION_STACK}>
        <SectionHeader>
          <h2 className={SECTION_TITLE}>
            Freelancing is great but messy client communication often creates constant chaos and frustration.
          </h2>
          <p className={`${SECTION_SUBTITLE} max-w-[1102px]`}>
            Stop wasting hours decoding rambling voice notes, messy emails, and unclear requests. Our tool instantly transforms chaotic client messages into clear, professional project scopes so you can focus on delivering great work.
          </p>
        </SectionHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {MESSAGES.map((msg) => (
            <div key={msg.source} className="bg-white/80 backdrop-blur-md border border-primary/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-9 flex flex-col gap-3 sm:gap-4 shadow-md hover:shadow-xl transition-shadow hover:scale-105 transform-gpu duration-300">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3 py-1 bg-primary text-white rounded-full text-sm font-medium">{msg.source}</span>
                <span className="font-poppins text-xs sm:text-sm text-neutral-700 shrink-0">{msg.time}</span>
              </div>
              <p className="font-poppins text-neutral-600 text-sm sm:text-base md:text-lg leading-6 sm:leading-7">{msg.text}</p>
            </div>
          ))}
        </div>
      </LandingContainer>
    </LandingSection>
  );
}
