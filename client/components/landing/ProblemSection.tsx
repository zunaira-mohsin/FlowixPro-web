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
    <section className="bg-[#F9FAFA] py-10 md:py-12 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6 max-w-[936px] mx-auto text-center">
          <h2 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-3xl md:text-[40px] text-[#0C1322] leading-snug tracking-tight">
            Freelancing is great but messy client communication often creates constant chaos and frustration.
          </h2>
          <p className="text-[#0C1322] text-lg md:text-2xl leading-relaxed tracking-tight max-w-[1102px]">
            Stop wasting hours decoding rambling voice notes, messy emails, and unclear requests. Our tool instantly transforms chaotic client messages into clear, professional project scopes so you can focus on delivering great work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MESSAGES.map((msg) => (
            <div key={msg.source} className="bg-white border border-[#C4C4C4] rounded-3xl p-9 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-poppins font-medium text-xl text-neutral-700">{msg.source}</span>
                <span className="font-poppins text-sm text-neutral-700">{msg.time}</span>
              </div>
              <p className="font-poppins text-neutral-600 text-base md:text-lg leading-7">{msg.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
