import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaXTwitter,
} from "react-icons/fa6";

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/a23c31422abf5acaf5b4af18024ee40d553385e1?width=310"
          alt="FlowixPro Logo"
          className="h-8 w-auto max-w-[150px]"
        />

       {/* Desktop nav */}
<div className="hidden lg:flex items-center gap-8">
  {[
    { name: "Home", to: "/" },
    { name: "Product", to: "/coming-soon" },
    { name: "Template", to: "/coming-soon" },
    { name: "Services", to: "/coming-soon" },
    { name: "Resources", to: "/coming-soon" },
  ].map((item, i) => (
    <Link
      key={item.name}
      to={item.to}
      className={`font-nunito text-[17px] text-neutral-700 hover:text-brand-primary transition-colors ${
        i === 0 ? "font-bold" : "font-semibold"
      }`}
    >
      {item.name}
    </Link>
  ))}
</div>

        {/* CTA buttons */}
        <div className="hidden lg:flex items-center gap-1">
          <button className="px-6 py-3 font-semibold text-[17px] text-neutral-700 rounded-xl hover:bg-gray-50 transition-colors font-poppins">
            Login
          </button>
          <button className="px-6 py-3 font-semibold text-[17px] text-white bg-brand-primary rounded-xl hover:bg-brand-primary/90 transition-colors font-poppins">
            Get Started
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-5 h-0.5 bg-neutral-700 mb-1" />
          <div className="w-5 h-0.5 bg-neutral-700 mb-1" />
          <div className="w-5 h-0.5 bg-neutral-700" />
        </button>
      </div>

     {/* Mobile menu */}
{menuOpen && (
  <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
    {[
      { name: "Home", to: "/" },
      { name: "Product", to: "/coming-soon" },
      { name: "Template", to: "/coming-soon" },
      { name: "Services", to: "/coming-soon" },
      { name: "Resources", to: "/coming-soon" },
    ].map((item, i) => (
      <Link
        key={item.name}
        to={item.to}
        className={`font-nunito text-[17px] text-neutral-700 hover:text-brand-primary transition-colors ${
          i === 0 ? "font-bold" : "font-semibold"
        }`}
        onClick={() => setMenuOpen(false)} // 👈 important UX fix
      >
        {item.name}
      </Link>
    ))}

    <div className="flex gap-3 pt-2">
      <button className="flex-1 py-3 font-semibold text-neutral-700 border border-neutral-300 rounded-xl font-poppins">
        Login
      </button>
      <button className="flex-1 py-3 font-semibold text-white bg-brand-primary rounded-xl font-poppins">
        Get Started
      </button>
    </div>
  </div>
)}
    </nav>
  );
}

// ─── Check Icon ───────────────────────────────────────────────────────────────
function CheckIcon({ color = "#15803D" }: { color?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="flex-shrink-0">
      <path
        d="M8.6 11.8L6.45 9.65C6.26667 9.46667 6.03333 9.375 5.75 9.375C5.46667 9.375 5.23333 9.46667 5.05 9.65C4.86667 9.83333 4.775 10.0667 4.775 10.35C4.775 10.6333 4.86667 10.8667 5.05 11.05L7.9 13.9C8.1 14.1 8.33333 14.2 8.6 14.2C8.86667 14.2 9.1 14.1 9.3 13.9L14.95 8.25C15.1333 8.06667 15.225 7.83333 15.225 7.55C15.225 7.26667 15.1333 7.03333 14.95 6.85C14.7667 6.66667 14.5333 6.575 14.25 6.575C13.9667 6.575 13.7333 6.66667 13.55 6.85L8.6 11.8ZM10 20C8.61667 20 7.31667 19.7375 6.1 19.2125C4.88333 18.6875 3.825 17.975 2.925 17.075C2.025 16.175 1.3125 15.1167 0.7875 13.9C0.2625 12.6833 0 11.3833 0 10C0 8.61667 0.2625 7.31667 0.7875 6.1C1.3125 4.88333 2.025 3.825 2.925 2.925C3.825 2.025 4.88333 1.3125 6.1 0.7875C7.31667 0.2625 8.61667 0 10 0C11.3833 0 12.6833 0.2625 13.9 0.7875C15.1167 1.3125 16.175 2.025 17.075 2.925C17.975 3.825 18.6875 4.88333 19.2125 6.1C19.7375 7.31667 20 8.61667 20 10C20 11.3833 19.7375 12.6833 19.2125 13.9C18.6875 15.1167 17.975 16.175 17.075 17.075C16.175 17.975 15.1167 18.6875 13.9 19.2125C12.6833 19.7375 11.3833 20 10 20ZM10 18C12.2333 18 14.125 17.225 15.675 15.675C17.225 14.125 18 12.2333 18 10C18 7.76667 17.225 5.875 15.675 4.325C14.125 2.775 12.2333 2 10 2C7.76667 2 5.875 2.775 4.325 4.325C2.775 5.875 2 7.76667 2 10C2 12.2333 2.775 14.125 4.325 15.675C5.875 17.225 7.76667 18 10 18Z"
        fill={color}
      />
    </svg>
  );
}

// ─── Dashboard Mockup ────────────────────────────────────────────────────────
function DashboardMockup() {
  return (
    <div className="w-full max-w-[560px] lg:max-w-[520px] bg-white rounded-lg border border-[#93A3BD] overflow-hidden flex flex-col">
      {/* Browser chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 md:px-5 md:py-3 border-b border-[#1BBBD4]">
        <div className="flex items-center gap-4">
          <div className="w-3 h-3 rounded-full bg-[#DABB0C]" />
          <div className="w-3 h-3 rounded-full bg-[#00AC48]" />
          <div className="w-3 h-3 rounded-full bg-[#007D8B]" />
        </div>
        <div className="flex items-center gap-2 border border-neutral-700 rounded-xl px-3 py-1.5">
          <span className="text-neutral-700 font-poppins text-xs md:text-sm">app.flowixpro.com/dashboard</span>
        </div>
        <div className="w-12" />
      </div>

      {/* Content */}
      <div className="p-4 md:p-5 flex flex-col gap-4">
        {/* WhatsApp message */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <svg width="14" height="13" viewBox="0 0 14 13" fill="none">
              <path d="M13.5 12.45C13.4385 12.5461 13.3364 12.6007 13.1936 12.6137C13.0507 12.6267 12.9226 12.5764 12.8091 12.4629L11.3078 10.9614H3.98081C3.61594 10.9614 3.30356 10.8315 3.04369 10.5716C2.78381 10.3119 2.65387 9.9995 2.65387 9.6345V9.17306H10.8174C11.1902 9.17306 11.5093 9.04031 11.7748 8.77481C12.0403 8.50931 12.1731 8.19012 12.1731 7.81725V2.625H12.6347C12.9996 2.625 13.3119 2.75494 13.5718 3.01481C13.8317 3.27469 13.9616 3.58706 13.9616 3.95194V11.9769C13.9616 12.1153 13.9154 12.2287 13.8231 12.3172C13.7308 12.4057 13.6231 12.45 13.5 12.45ZM1.125 7.60969L2.18663 6.54806H9.31744C9.38469 6.54806 9.43994 6.52644 9.48319 6.48319C9.52644 6.43994 9.54806 6.38462 9.54806 6.31725V1.35581C9.54806 1.28844 9.52644 1.23313 9.48319 1.18988C9.43994 1.14663 9.38469 1.125 9.31744 1.125H1.35581C1.28856 1.125 1.23325 1.14663 1.18987 1.18988C1.14662 1.23313 1.125 1.28844 1.125 1.35581V7.60969ZM0.675563 9.37781C0.501188 9.37781 0.345 9.31437 0.207 9.1875C0.069 9.0605 0 8.89306 0 8.68519V1.35581C0 0.982937 0.13275 0.66375 0.39825 0.39825C0.66375 0.13275 0.982937 0 1.35581 0H9.31744C9.69019 0 10.0093 0.13275 10.2748 0.39825C10.5403 0.66375 10.6731 0.982937 10.6731 1.35581V6.31725C10.6731 6.69012 10.5403 7.00931 10.2748 7.27481C10.0093 7.54031 9.69019 7.67306 9.31744 7.67306H2.65387L1.15256 9.17456C1.08231 9.24469 1.00706 9.29612 0.926812 9.32887C0.846437 9.3615 0.762688 9.37781 0.675563 9.37781Z" fill="#374151"/>
            </svg>
            <span className="text-neutral-700 font-poppins text-sm font-medium">Raw Client Message (WhatsApp)</span>
          </div>
          <div className="bg-[#F9F9FA] border border-[#ECEDEF] rounded-tl-none rounded-tr-3xl rounded-bl-3xl rounded-br-3xl p-3">
            <p className="text-black font-poppins text-xs md:text-sm leading-5">
              "Hey! So for the website... we need like 5 pages, maybe a blog? Oh and the logo should be blue but not too blue haha. Can we start Tuesday? Budget is around $3k. Need it done by next month please!! Also can it be SEO friendly?"
            </p>
          </div>
        </div>

        {/* Scope header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path d="M0.676125 13.1711C0.484 13.1711 0.323312 13.1061 0.194063 12.9761C0.0646875 12.8461 0 12.6851 0 12.4929V8.42419C0 8.23206 0.065 8.07137 0.195 7.94213C0.325 7.81275 0.486062 7.74806 0.678187 7.74806H4.74694C4.93906 7.74806 5.09975 7.81306 5.229 7.94306C5.35838 8.07306 5.42306 8.23413 5.42306 8.42625V12.495C5.42306 12.6871 5.35806 12.8478 5.22806 12.9771C5.09806 13.1064 4.937 13.1711 4.74488 13.1711H0.676125ZM1.125 12.0461H4.29806V8.87306H1.125V12.0461ZM8.86575 5.29613H4.05731C3.79856 5.29613 3.60456 5.18 3.47531 4.94775C3.34594 4.7155 3.34906 4.48644 3.48469 4.26056L5.88169 0.331688C6.01831 0.110563 6.21188 0 6.46238 0C6.71275 0 6.90575 0.110563 7.04138 0.331688L9.43838 4.26056C9.574 4.48644 9.57713 4.7155 9.44775 4.94775C9.3185 5.18 9.1245 5.29613 8.86575 5.29613ZM4.84031 4.17113H8.08275L6.46163 1.56337L4.84031 4.17113ZM13.9254 14.5701L12.3476 12.9923C12.0995 13.172 11.8271 13.3092 11.5305 13.404C11.2339 13.4987 10.9193 13.5461 10.5866 13.5461C9.726 13.5461 8.99644 13.2468 8.39794 12.6482C7.79931 12.0497 7.5 11.3201 7.5 10.4595C7.5 9.599 7.79931 8.86944 8.39794 8.27081C8.99644 7.67231 9.726 7.37306 10.5866 7.37306C11.4471 7.37306 12.1767 7.67231 12.7753 8.27081C13.3738 8.86944 13.6731 9.599 13.6731 10.4595C13.6731 10.7845 13.6257 11.0941 13.5309 11.3884C13.4363 11.6826 13.3053 11.9538 13.1379 12.2019L14.7159 13.7798C14.8197 13.8836 14.8728 14.0142 14.8753 14.1714C14.8777 14.3286 14.8246 14.4614 14.7159 14.5701C14.6072 14.6788 14.4754 14.7332 14.3207 14.7332C14.1659 14.7332 14.0342 14.6788 13.9254 14.5701ZM11.9792 11.8523C12.3584 11.4731 12.5481 11.009 12.5481 10.4599C12.5481 9.91062 12.3585 9.44631 11.9794 9.06694C11.6001 8.68769 11.1359 8.49806 10.5868 8.49806C10.0376 8.49806 9.57331 8.68763 9.19406 9.06675C8.81469 9.446 8.625 9.91019 8.625 10.4593C8.625 11.0086 8.81463 11.4728 9.19388 11.8521C9.573 12.2314 10.0371 12.4211 10.5863 12.4211C11.1355 12.4211 11.5998 12.2315 11.9792 11.8523Z" fill="#374151"/>
            </svg>
            <span className="text-neutral-700 font-poppins text-sm font-medium">PROFESSIONAL PRODUCT SCOPE</span>
          </div>
          <button className="flex items-center gap-1.5 border border-neutral-300 bg-[#F6F5F5] rounded-full px-2.5 py-1.5 text-xs text-neutral-700 font-poppins font-medium">
            <svg width="9" height="11" viewBox="0 0 9 11" fill="none">
              <path d="M2.88609 8.15625C2.61141 8.15625 2.37891 8.06109 2.18859 7.87078C1.99828 7.68047 1.90313 7.44797 1.90313 7.17329V0.982964C1.90313 0.70828 1.99828 0.475781 2.18859 0.285469C2.37891 0.0951563 2.61141 0 2.88609 0H7.44516C7.71985 0 7.95234 0.0951563 8.14266 0.285469C8.33297 0.475781 8.42813 0.70828 8.42813 0.982964V7.17329C8.42813 7.44797 8.33297 7.68047 8.14266 7.87078C7.95234 8.06109 7.71985 8.15625 7.44516 8.15625H2.88609ZM2.88609 7.34062H7.44516C7.48703 7.34062 7.52536 7.32318 7.56016 7.28829C7.59506 7.25349 7.6125 7.21515 7.6125 7.17329V0.982964C7.6125 0.941095 7.59506 0.902761 7.56016 0.867961C7.52536 0.83307 7.48703 0.815625 7.44516 0.815625H2.88609C2.84422 0.815625 2.80589 0.83307 2.77109 0.867961C2.7362 0.902761 2.71875 0.941095 2.71875 0.982964V7.17329C2.71875 7.21515 2.7362 7.25349 2.77109 7.28829C2.80589 7.32318 2.84422 7.34062 2.88609 7.34062ZM0.982964 10.0594C0.70828 10.0594 0.475781 9.96422 0.285469 9.77391C0.0951563 9.58359 0 9.3511 0 9.07641V2.47828C0 2.36255 0.0390593 2.26562 0.117178 2.18751C0.195206 2.10948 0.292084 2.07046 0.407813 2.07046C0.523541 2.07046 0.620464 2.10948 0.698583 2.18751C0.776611 2.26562 0.815625 2.36255 0.815625 2.47828V9.07641C0.815625 9.11828 0.83307 9.15661 0.867961 9.19141C0.902761 9.22631 0.941095 9.24375 0.982964 9.24375H5.94985C6.06558 9.24375 6.1625 9.28276 6.24062 9.36079C6.31865 9.43891 6.35766 9.53583 6.35766 9.65156C6.35766 9.76729 6.31865 9.86417 6.24062 9.9422C6.1625 10.0203 6.06558 10.0594 5.94985 10.0594H0.982964Z" fill="#374151"/>
            </svg>
            Copy Markdown
          </button>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "Timeline", value: "4 Weeks (Oct 24)" },
            { label: "Fixed Budget", value: "$ 3,000.00 USD" },
            { label: "Milestones", value: "15 Oct – Completion" },
          ].map((item) => (
            <div key={item.label} className="border border-brand-primary rounded-xl p-2.5 bg-white flex flex-col gap-1.5">
              <span className="text-neutral-700 font-poppins text-[11px] md:text-xs font-medium">{item.label}</span>
              <span className="text-neutral-800 font-poppins text-[11px] md:text-xs font-semibold leading-tight">{item.value}</span>
            </div>
          ))}
        </div>

        {/* Deliverables */}
        <div className="border border-brand-primary rounded-xl p-3 bg-white flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <CheckIcon color="#374151" />
            <span className="text-neutral-700 font-poppins text-xs font-medium">Deliverables</span>
          </div>
          <p className="text-neutral-800 font-poppins text-xs md:text-sm font-medium leading-5">
            5-Page Responsive Web Design<br />
            Integrated CMS / Blog System<br />
            Brand Identity (Blue Palette)<br />
            SEO Foundation & Optimization
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="bg-[#F9FAFA] py-8 md:py-12 lg:min-h-screen lg:py-6">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col lg:flex-row items-start lg:items-stretch justify-between gap-7 lg:gap-12 lg:min-h-screen">
        {/* Left */}
        <div className="flex h-full flex-col justify-between gap-8 max-w-[560px] lg:pr-4 lg:pt-0">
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
            {/* Avatar stack */}
            <div className="flex -space-x-2">
              {[
                "https://i.pravatar.cc/64?img=12",
                "https://i.pravatar.cc/64?img=32",
                "https://i.pravatar.cc/64?img=45",
                "https://i.pravatar.cc/64?img=56",
              ].map((src, i) => (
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

        {/* Right: Dashboard mockup */}
        <div className="w-full lg:w-auto lg:flex-shrink-0 lg:self-start flex items-start">
          <div className="w-full max-w-[520px] md:max-w-[560px] mx-auto lg:mx-0 flex items-start">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Stats Section ────────────────────────────────────────────────────────────
function StatsSection() {
  const stats = [
    { label: "Scope Generated", value: "10K+" },
    { label: "Agencies", value: "500+" },
    { label: "Accuracy", value: "98%" },
  ];
  return (
    <section className="bg-[#F9FAFA] py-12 md:py-14 lg:py-16">
      <div className="max-w-[1100px] mx-auto px-6 py-2 flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 lg:gap-24">
        {stats.map((s, i) => (
          <div key={s.label} className="flex flex-col items-center gap-2">
            <p className="font-poppins text-2xl text-neutral-800 text-center tracking-tight">{s.label}</p>
            <p className="font-poppins font-bold text-6xl md:text-7xl text-neutral-800 tracking-tight leading-none">{s.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Problem Section ─────────────────────────────────────────────────────────
function ProblemSection() {
  const messages = [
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

  return (
    <section className="bg-[#F9FAFA] py-10 md:py-12 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col items-center gap-6 max-w-[936px] mx-auto text-center">
          <h2 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-3xl md:text-[40px] text-[#0C1322] leading-snug tracking-tight">
            Freelancing is great but messy client communication often creates constant chaos and frustration.
          </h2>
          <p className="text-[#0C1322] text-lg md:text-2xl leading-relaxed tracking-tight max-w-[1102px]">
            Stop wasting hours decoding rambling voice notes, messy emails, and unclear requests. Our tool instantly transforms chaotic client messages into clear, professional project scopes so you can focus on delivering great work.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {messages.map((msg) => (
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

// ─── Comparison Section ───────────────────────────────────────────────────────
function ComparisonSection() {
  return (
    <section className="bg-[#F9FAFA] py-10 md:py-12 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col items-center gap-6 max-w-[936px] mx-auto text-center">
          <h2 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-3xl md:text-[40px] text-[#0C1322] leading-snug tracking-tight">
            Clarity is just one simple paste away from messy client communication chaos.
          </h2>
          <p className="text-[#0C1322] text-lg md:text-2xl leading-relaxed tracking-tight max-w-[1102px]">
            Compare the messy, confusing client messages to the clean, professional project scopes created instantly by our tool. Stop struggling with unclear requests and start delivering work with perfect clarity and confidence.
          </p>
        </div>

        {/* Side by side */}
        <div className="flex flex-col lg:flex-row items-stretch gap-10 max-w-[1214px] mx-auto w-full">
          {/* Problem */}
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

          {/* Solution */}
          <div className="flex-1 border border-dashed border-[#1BBBD4] rounded-xl p-6 flex flex-col gap-6">
            <div className="self-start bg-[#1BBBD4] text-white rounded-full px-4 py-2 text-base font-normal">
              FlowixPro Solution
            </div>
            <div className="flex gap-5">
              <div className="w-1.5 rounded-full bg-[#1BBBD4] flex-shrink-0" />
              <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-2xl text-black leading-7 tracking-tight">Project Scope: Web Development</h3>
                <div className="flex flex-col gap-3">
                  {[
                    "5-Page Responsive Design Architecture",
                    "Core Brand Identity & Color System",
                    "Full SEO Foundation & Meta Optimization",
                  ].map((item) => (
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

// ─── Demo Section ─────────────────────────────────────────────────────────────
function DemoSection() {
  const [text, setText] = useState(
    "Hey! I need a website like Amazon but way simpler and cheaper, can you do it?  Also maybe some logo work and I need a way to sell my PDF guides but I don't have a payment processor yet. I was thinking maybe we launch in two weeks? I'm on a tight budget but I want it to look super high-end and premium. Let me know what you need from me, I'm busy but can talk on WhatsApp later tonight maybe??"
  );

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

        {/* Input area */}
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

// ─── How It Works ─────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    {
      icon: (
        <svg width="31" height="35" viewBox="0 0 31 35" fill="none">
          <path d="M26.9167 28.5H9.5C8.62917 28.5 7.88368 28.1899 7.26354 27.5698C6.6434 26.9497 6.33333 26.2042 6.33333 25.3333V3.16667C6.33333 2.29583 6.6434 1.55035 7.26354 0.930208C7.88368 0.310069 8.62917 0 9.5 0H19.2771C19.6993 0 20.1017 0.0791667 20.4844 0.2375C20.867 0.395833 21.2035 0.620139 21.4937 0.910417L29.1729 8.58958C29.4632 8.87986 29.6875 9.21632 29.8458 9.59896C30.0042 9.9816 30.0833 10.384 30.0833 10.8062V25.3333C30.0833 26.2042 29.7733 26.9497 29.1531 27.5698C28.533 28.1899 27.7875 28.5 26.9167 28.5ZM26.9167 11.0833H21.375C20.7153 11.0833 20.1545 10.8524 19.6927 10.3906C19.2309 9.92882 19 9.36806 19 8.70833V3.16667H9.5V25.3333H26.9167V11.0833ZM3.16667 34.8333C2.29583 34.8333 1.55035 34.5233 0.930208 33.9031C0.31007 33.283 0 32.5375 0 31.6667V11.0833C0 10.6347 0.151736 10.2587 0.455208 9.95521C0.758681 9.65174 1.13472 9.5 1.58333 9.5C2.03194 9.5 2.40799 9.65174 2.71146 9.95521C3.01493 10.2587 3.16667 10.6347 3.16667 11.0833V31.6667H19C19.4486 31.6667 19.8247 31.8184 20.1281 32.1219C20.4316 32.4253 20.5833 32.8014 20.5833 33.25C20.5833 33.6986 20.4316 34.0746 20.1281 34.3781C19.8247 34.6816 19.4486 34.8333 19 34.8333H3.16667Z" fill="#374151"/>
        </svg>
      ),
      title: "Paste Your Chaos",
      description: "Receive a clean, professional project scope document instantly. The output includes well-organized sections for project overview, deliverables, timeline, budget, design requirements, and next steps — ready to send to your client or use internally. Export it as a polished PDF or Markdown file with one click.",
    },
    {
      icon: (
        <svg width="33" height="28" viewBox="0 0 33 28" fill="none">
          <path d="M28.5198 19C28.9552 19 29.3313 19.1583 29.6479 19.475L32.1417 22.0083C32.4583 22.325 32.6167 22.6944 32.6167 23.1167C32.6167 23.5389 32.4583 23.9083 32.1417 24.225C31.825 24.5417 31.4556 24.7 31.0333 24.7C30.6111 24.7 30.2417 24.5417 29.925 24.225L27.3917 21.7313C27.075 21.4146 26.9167 21.0385 26.9167 20.6031C26.9167 20.1677 27.075 19.7917 27.3917 19.475C27.7083 19.1583 28.0844 19 28.5198 19ZM16.3083 23.0771L9.7375 27.0354C9.44722 27.2201 9.14375 27.2993 8.82708 27.2729C8.51042 27.2465 8.23333 27.141 7.99583 26.9562C7.75833 26.7715 7.57361 26.5406 7.44167 26.2635C7.30972 25.9865 7.28333 25.6764 7.3625 25.3333L9.10417 17.8521L3.28542 12.825C3.02153 12.5875 2.8566 12.317 2.79063 12.0135C2.72465 11.7101 2.74444 11.4132 2.85 11.1229C2.95556 10.8326 3.11389 10.5951 3.325 10.4104C3.53611 10.2257 3.82639 10.1069 4.19583 10.0542L11.875 9.38125L14.8438 2.33542C14.9757 2.01875 15.1802 1.78125 15.4573 1.62292C15.7344 1.46458 16.0181 1.38542 16.3083 1.38542C16.5986 1.38542 16.8823 1.46458 17.1594 1.62292C17.4365 1.78125 17.641 2.01875 17.7729 2.33542L20.7417 9.38125L28.4208 10.0542C28.7903 10.1069 29.0806 10.2257 29.2917 10.4104C29.5028 10.5951 29.6611 10.8326 29.7667 11.1229C29.8722 11.4132 29.892 11.7101 29.826 12.0135C29.7601 12.317 29.5951 12.5875 29.3312 12.825L23.5125 17.8521L25.2542 25.3333C25.3333 25.6764 25.3069 25.9865 25.175 26.2635C25.0431 26.5406 24.8583 26.7715 24.6208 26.9562C24.3833 27.141 24.1063 27.2465 23.7896 27.2729C23.4729 27.2993 23.1694 27.2201 22.8792 27.0354L16.3083 23.0771Z" fill="#374151"/>
        </svg>
      ),
      title: "AI Smart Analysis",
      description: "Our advanced AI deeply analyzes the messy input to extract all key project elements including deliverables, timelines, budget details, design preferences, technical requirements, and hidden expectations. It intelligently identifies priorities and structures everything logically.",
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M15.8333 22.1667C17.3903 22.1667 19.0726 21.8962 20.8802 21.3552C22.6878 20.8142 25.1882 19.8444 28.3813 18.4458C28.434 18.1556 28.467 17.8719 28.4802 17.5948C28.4934 17.3177 28.5 17.034 28.5 16.7437C28.5 16.4535 28.3878 16.216 28.1635 16.0312C27.9392 15.8465 27.6819 15.7937 27.3917 15.8729C27.0222 16.0049 26.6132 16.1434 26.1646 16.2885C25.716 16.4337 25.1486 16.6514 24.4625 16.9417C22.6417 17.7069 21.0847 18.2413 19.7917 18.5448C18.4986 18.8483 17.1792 19 15.8333 19C14.4611 19 13.1153 18.8417 11.7958 18.525C10.4764 18.2083 8.86667 17.6674 6.96667 16.9021C6.28056 16.6118 5.75278 16.4007 5.38333 16.2687L4.275 15.8729C3.98472 15.7674 3.72743 15.8135 3.50312 16.0115C3.27882 16.2094 3.16667 16.4535 3.16667 16.7437C3.16667 17.034 3.17326 17.3177 3.18646 17.5948C3.19965 17.8719 3.23264 18.1556 3.28542 18.4458C5.95069 19.7125 8.3191 20.6493 10.3906 21.2562C12.4622 21.8632 14.2764 22.1667 15.8333 22.1667ZM11.3604 10.8062C10.1201 9.56597 9.5 8.075 9.5 6.33333C9.5 4.59167 10.1201 3.10069 11.3604 1.86042C12.6007 0.620139 14.0917 0 15.8333 0C17.575 0 19.066 0.620139 20.3062 1.86042C21.5465 3.10069 22.1667 4.59167 22.1667 6.33333C22.1667 8.075 21.5465 9.56597 20.3062 10.8062C19.066 12.0465 17.575 12.6667 15.8333 12.6667C14.0917 12.6667 12.6007 12.0465 11.3604 10.8062Z" fill="#1C1B1F"/>
        </svg>
      ),
      title: "Get Instant Clarity",
      description: "Receive a clean, professional, and well-structured project scope document instantly. The output includes clear deliverables, timelines, budget alignment, responsibilities, and next steps — ready to send to your client. Export it as a polished PDF or Markdown file.",
    },
  ];

  return (
    <section className="bg-[#F9FAFA] py-10 md:py-12 lg:py-14">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6 max-w-[936px] mx-auto text-center">
          <h2 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-3xl md:text-[40px] text-[#0C1322] leading-snug tracking-tight">
            Achieve perfect clarity by transforming messy client messages in just 3 simple steps.
          </h2>
          <p className="text-[#0C1322] text-lg md:text-2xl leading-relaxed tracking-tight max-w-[1102px]">
            Paste the chaotic message, watch our tool instantly organize it, and receive a clean, professional project scope with clear requirements, timeline, and deliverables — all in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div key={step.title} className="bg-neutral-50 border border-neutral-300 rounded-3xl p-6 flex flex-col gap-16">
              <div className="w-[38px] h-[38px] flex items-center justify-center">
                {step.icon}
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-2xl text-neutral-800">{step.title}</h3>
                <p className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] text-neutral-700 text-base md:text-lg leading-6">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing Section ──────────────────────────────────────────────────────────
function PricingSection() {
  const soloFeatures = [
    "30 AI Client Analyses / month",
    "Client Message → Project Summary",
    "Scope (Included / Not Included)",
    "Missing Information Detection",
    "Smart Questions Generator",
    "Risk Warnings",
    "Copy Client Reply",
  ];
  const proFeatures = [
    "150 AI Client Analyses / month",
    "Advanced Requirement Breakdown",
    "Proposal Generator",
    "Cost Estimation Assistant",
    "Project Timeline Generator",
    "Reusable Templates",
    "Priority Processing",
    "Branded Exports",
    "Client Communication History",
  ];
  const agencyFeatures = [
    "Unlimited AI Analyses",
    "5 Team Members",
    "Shared Workspace",
    "Team Collaboration",
    "Sales-to-Delivery Handoff Reports",
    "Agency Knowledge Base",
    "Custom Templates",
    "White Label Reports",
    "Priority Support",
  ];

  return (
    <section className="bg-[#F9FAFA] py-12 md:py-14 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col items-center gap-3 max-w-[936px] mx-auto text-center">
          <h2 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-3xl md:text-[40px] text-[#0C1322] leading-snug tracking-tight">
            Simple and Transparent Pricing
          </h2>
          <p className="text-[#0C1322] text-lg md:text-2xl leading-relaxed tracking-tight max-w-[712px]">
            Choose the perfect plan that matches your freelance workload and project volume with complete transparency.
          </p>
          Start your 7-day free trial and see how FlowixPro helps you turn client conversations into clear requirements, accurate scopes, and professional proposals.
        </div>

        <div className="bg-white rounded-[32px] p-4 md:p-5 flex flex-col lg:flex-row items-stretch gap-5 lg:gap-6 mx-auto w-full max-w-[1080px] shadow-[0_20px_60px_rgba(15,23,42,0.06)] ring-1 ring-[#E7EDF5]">
          {/* FlowixPro Solo */}
          <div className="flex-1 bg-brand-50 rounded-[30px] overflow-hidden flex flex-col border border-white/70">
            <div className="p-8 flex flex-col gap-4">
              <p className="font-poppins font-semibold text-base text-[#1D2127] tracking-wide">FlowixPro Solo</p>
              <div className="flex items-baseline gap-2">
                <span className="font-poppins font-extrabold text-4xl text-[#1D2127]">$19</span>
                <div className="flex flex-col">
                  <span className="font-poppins text-xs text-[#B9BEC1]">/month</span>
                  <span className="font-poppins text-xs text-[#B9BEC1]">billed monthly</span>
                </div>
              </div>
            </div>
            <div className="px-6 pb-6 flex flex-col gap-9 flex-1">
              <div className="flex flex-col gap-3 flex-1">
                <p className="font-poppins font-semibold text-sm text-[#1D2127]">Includes</p>
                {soloFeatures.map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#EBEFF0] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M7.84529 1.42682L2.92683 7.32897L0.188477 4.51237L1.14447 3.58293L2.85056 5.33776L6.82099 0.573242L7.84529 1.42682Z" fill="#B9BEC1"/>
                      </svg>
                    </div>
                    <span className="font-poppins font-medium text-sm text-[#1D2127] leading-5">{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-4 font-semibold text-lg text-brand-primary bg-[#F1EFFF] rounded-xl font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] hover:bg-brand-primary/10 transition-colors">
                Choose Plan
              </button>
            </div>
          </div>

          {/* FlowixPro Pro */}
          <div className="flex-1 bg-brand-primary rounded-[30px] overflow-hidden flex flex-col relative shadow-[0_20px_45px_rgba(25,152,172,0.18)]">
            <div className="p-8 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <p className="font-poppins font-semibold text-base text-white tracking-wide">FlowixPro Pro</p>
                <span className="bg-white text-brand-primary-light font-poppins font-medium text-xs px-2 py-1.5 rounded-lg tracking-wide">Most Popular</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-poppins font-extrabold text-4xl text-white">$49</span>
                <div className="flex flex-col">
                  <span className="font-poppins text-xs text-[#B9BEC1]">/month</span>
                  <span className="font-poppins text-xs text-[#B9BEC1]">billed monthly</span>
                </div>
              </div>
            </div>
            <div className="px-6 pb-6 flex flex-col gap-9 flex-1">
              <div className="flex flex-col gap-3 flex-1">
                <p className="font-poppins font-semibold text-sm text-white">Includes everything in Solo plus:</p>
                {proFeatures.map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded-full bg-brand-primary-light flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M7.84529 1.42682L2.92683 7.32897L0.188477 4.51237L1.14447 3.58293L2.85056 5.33776L6.82099 0.573242L7.84529 1.42682Z" fill="white"/>
                      </svg>
                    </div>
                    <span className="font-poppins font-medium text-sm text-white leading-5">{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-4 font-semibold text-lg text-brand-primary bg-white rounded-xl font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] hover:bg-white/90 transition-colors">
                Get Started
              </button>
            </div>
          </div>

          {/* FlowixPro Agency */}
          <div className="flex-1 bg-brand-50 rounded-[30px] overflow-hidden flex flex-col border border-white/70">
            <div className="p-8 flex flex-col gap-4">
              <p className="font-poppins font-semibold text-base text-[#1D2127] tracking-wide">FlowixPro Agency</p>
              <div className="flex items-baseline gap-2">
                <span className="font-poppins font-extrabold text-4xl text-[#1D2127]">$149</span>
                <div className="flex flex-col">
                  <span className="font-poppins text-xs text-[#B9BEC1]">/month</span>
                  <span className="font-poppins text-xs text-[#B9BEC1]">billed monthly</span>
                </div>
              </div>
            </div>
            <div className="px-6 pb-6 flex flex-col gap-9 flex-1">
              <div className="flex flex-col gap-3 flex-1">
                <p className="font-poppins font-semibold text-sm text-[#1D2127]">Includes everything in Pro plus:</p>
                {agencyFeatures.map((f) => (
                  <div key={f} className="flex items-start gap-2">
                    <div className="w-4 h-4 rounded-full bg-[#EBEFF0] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                        <path d="M7.84529 1.42682L2.92683 7.32897L0.188477 4.51237L1.14447 3.58293L2.85056 5.33776L6.82099 0.573242L7.84529 1.42682Z" fill="#B9BEC1"/>
                      </svg>
                    </div>
                    <span className="font-poppins font-medium text-sm text-[#1D2127] leading-5">{f}</span>
                  </div>
                ))}
              </div>
              <button className="w-full py-4 font-semibold text-lg text-brand-primary bg-[#F1EFFF] rounded-xl font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] hover:bg-brand-primary/10 transition-colors">
                Choose Plan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Features Section ─────────────────────────────────────────────────────────
function FeaturesSection() {
  const features = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <path d="M19.574 4.1086C19.1913 3.72596 19 3.25756 19 2.7034C19 2.14923 19.1913 1.68083 19.574 1.29819C19.9566 0.915548 20.425 0.724229 20.9792 0.724229C21.5333 0.724229 22.0017 0.915548 22.3844 1.29819C22.767 1.68083 22.9583 2.14923 22.9583 2.7034C22.9583 3.25756 22.767 3.72596 22.3844 4.1086C22.0017 4.49124 21.5333 4.68256 20.9792 4.68256C20.425 4.68256 19.9566 4.49124 19.574 4.1086ZM4.13646 5.0784C6.8941 2.09645 10.2785 0.407562 14.2896 0.0117284C14.7118 -0.0410494 15.0747 0.0842979 15.3781 0.38777C15.6816 0.691242 15.8333 1.06728 15.8333 1.5159C15.8333 1.93812 15.6948 2.30756 15.4177 2.62423C15.1406 2.9409 14.791 3.12562 14.3687 3.1784C11.1757 3.54784 8.51042 4.92006 6.37292 7.29506C4.23542 9.67006 3.16667 12.4937 3.16667 15.7659C3.16667 19.0645 4.23542 21.8947 6.37292 24.2565C8.51042 26.6183 11.1757 27.984 14.3687 28.3534C14.791 28.4062 15.1406 28.5909 15.4177 28.9076C15.6948 29.2242 15.8333 29.5937 15.8333 30.0159C15.8333 30.4645 15.6816 30.8406 15.3781 31.144C15.0747 31.4475 14.7118 31.5728 14.2896 31.5201C10.2521 31.1242 6.86111 29.4353 4.11667 26.4534C1.37222 23.4715 0 19.909 0 15.7659C0 11.6228 1.37882 8.06034 4.13646 5.0784Z" fill="#1698AC"/>
        </svg>
      ),
      title: "Save Hours Weekly",
      description: "Stop wasting time manually drafting scopes and chasing unclear details through endless emails and calls. Our AI instantly converts messy client messages into a complete, professional project scope in just 15 seconds — giving you back valuable hours every week to focus on actual client work.",
    },
    {
      icon: (
        <svg width="26" height="32" viewBox="0 0 26 32" fill="none">
          <path d="M12.6667 21.9292C14.6458 21.9292 16.3281 21.2365 17.7135 19.851C19.099 18.4656 19.7917 16.7833 19.7917 14.8042C19.7917 12.825 19.099 11.1427 17.7135 9.75729C16.3281 8.37187 14.6458 7.67917 12.6667 7.67917V10.0542C13.9861 10.0542 15.1076 10.516 16.0312 11.4396C16.9549 12.3632 17.4167 13.4847 17.4167 14.8042C17.4167 16.1236 16.9549 17.2451 16.0312 18.1688C15.1076 19.0924 13.9861 19.5542 12.6667 19.5542V28.1042C15.4111 27.2333 17.6806 25.4917 19.475 22.8792C21.2694 20.2667 22.1667 17.3639 22.1667 14.1708V6.68958L12.6667 3.12708L3.16667 6.68958V14.1708C3.16667 17.3639 4.06389 20.2667 5.85833 22.8792C7.65278 25.4917 9.92222 27.2333 12.6667 28.1042Z" fill="#1698AC"/>
        </svg>
      ),
      title: "Zero Scope Creep",
      description: "Clearly defined project boundaries protect you from unpaid extras and endless revisions. Every deliverable, timeline, and requirement is documented upfront. If it's not in the scope, it becomes a paid change order — helping you stay profitable and in control of every project.",
    },
    {
      icon: (
        <svg width="32" height="29" viewBox="0 0 32 29" fill="none">
          <path d="M1.58333 28.5C1.13472 28.5 0.758681 28.3483 0.455208 28.0448C0.151736 27.7413 0 27.3653 0 26.9167C0 26.4681 0.151736 26.092 0.455208 25.7885C0.758681 25.4851 1.13472 25.3333 1.58333 25.3333H30.0833C30.5319 25.3333 30.908 25.4851 31.2115 25.7885C31.5149 26.092 31.6667 26.4681 31.6667 26.9167C31.6667 27.3653 31.5149 27.7413 31.2115 28.0448C30.908 28.3483 30.5319 28.5 30.0833 28.5H1.58333ZM2.27604 23.0573C1.81424 22.5955 1.58333 22.0347 1.58333 21.375V15.0417C1.58333 14.3819 1.81424 13.8212 2.27604 13.3594C2.73785 12.8976 3.29861 12.6667 3.95833 12.6667C4.61806 12.6667 5.17882 12.8976 5.64062 13.3594C6.10243 13.8212 6.33333 14.3819 6.33333 15.0417V21.375C6.33333 22.0347 6.10243 22.5955 5.64062 23.0573C5.17882 23.5191 4.61806 23.75 3.95833 23.75C3.29861 23.75 2.73785 23.5191 2.27604 23.0573ZM26.026 23.0573C25.5642 22.5955 25.3333 22.0347 25.3333 21.375V2.375C25.3333 1.71528 25.5642 1.15451 26.026 0.692708C26.4878 0.230903 27.0486 0 27.7083 0C28.3681 0 28.9288 0.230903 29.3906 0.692708C29.8524 1.15451 30.0833 1.71528 30.0833 2.375V21.375C30.0833 22.0347 29.8524 22.5955 29.3906 23.0573C28.9288 23.5191 28.3681 23.75 27.7083 23.75C27.0486 23.75 26.4878 23.5191 26.026 23.0573Z" fill="#1698AC"/>
        </svg>
      ),
      title: "Professional Edge",
      description: "Stand out from other freelancers by presenting structured, polished, and corporate-grade project scopes. Impress clients with clear deliverables, timelines, and expectations that demonstrate professionalism and expertise, making it easier to justify your premium rates and win higher-value projects.",
    },
    {
      icon: (
        <svg width="15" height="29" viewBox="0 0 15 29" fill="none">
          <path d="M7.03117 28.5C6.58256 28.5 6.20652 28.3483 5.90305 28.0448C5.59958 27.7413 5.44784 27.3653 5.44784 26.9167V25.0958C4.26034 24.8319 3.21798 24.3701 2.32076 23.7104C1.42353 23.0507 0.697839 22.1271 0.143673 20.9396C-0.0410494 20.5701 -0.0476466 20.1809 0.123881 19.7719C0.295409 19.3628 0.605478 19.066 1.05409 18.8813C1.42353 18.7229 1.80617 18.7295 2.20201 18.901C2.59784 19.0726 2.90131 19.3563 3.11242 19.7521C3.56103 20.5438 4.1284 21.1441 4.81451 21.5531C5.50062 21.9622 6.34506 22.1667 7.34784 22.1667C8.42978 22.1667 9.3468 21.9226 10.0989 21.4344C10.851 20.9462 11.227 20.1875 11.227 19.1583C11.227 18.2347 10.9367 17.5024 10.3562 16.9615C9.77562 16.4205 8.42978 15.8069 6.31867 15.1208C4.04923 14.4083 2.49228 13.5573 1.64784 12.5677C0.803395 11.5781 0.381173 10.3708 0.381173 8.94583C0.381173 7.23056 0.93534 5.89792 2.04367 4.94792C3.15201 3.99792 4.28673 3.45694 5.44784 3.325V1.58333C5.44784 1.13472 5.59958 0.758681 5.90305 0.455208C6.20652 0.151736 6.58256 0 7.03117 0C7.47978 0 7.85583 0.151736 8.1593 0.455208C8.46277 0.758681 8.61451 1.13472 8.61451 1.58333V3.325C9.61728 3.48333 10.4881 3.8066 11.227 4.29479C11.9659 4.78299 12.5728 5.38333 13.0478 6.09583C13.2853 6.43889 13.3315 6.82153 13.1864 7.24375C13.0412 7.66597 12.7444 7.96944 12.2958 8.15417C11.9263 8.3125 11.5437 8.3191 11.1478 8.17396C10.752 8.02882 10.3826 7.77153 10.0395 7.40208C9.69645 7.03264 9.29402 6.74896 8.83222 6.55104C8.37041 6.35313 7.79645 6.25417 7.11034 6.25417C5.94923 6.25417 5.0652 6.51146 4.45826 7.02604C3.85131 7.54063 3.54784 8.18056 3.54784 8.94583C3.54784 9.81667 3.94367 10.5028 4.73534 11.0042C5.52701 11.5056 6.89923 12.0333 8.85201 12.5875C10.6728 13.1153 12.0517 13.9531 12.9885 15.101C13.9253 16.249 14.3937 17.575 14.3937 19.0792C14.3937 20.9528 13.8395 22.3778 12.7312 23.3542C11.6228 24.3306 10.2506 24.9375 8.61451 25.175V26.9167C8.61451 27.3653 8.46277 27.7413 8.1593 28.0448C7.85583 28.3483 7.47978 28.5 7.03117 28.5Z" fill="#1698AC"/>
        </svg>
      ),
      title: "Instant Quotes",
      description: "Get accurate, data-driven cost estimates for every deliverable and task within seconds. Our tool analyzes market rates and project complexity to help you price projects confidently, avoid underquoting, and ensure every proposal reflects the true value of your work.",
    },
  ];

  return (
    <section className="bg-[#F9FAFA] py-14 md:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 flex flex-col gap-10 lg:gap-12">
        <div className="flex flex-col items-center gap-4 max-w-[852px] mx-auto text-center">
          <span className="inline-flex items-center rounded-full border border-[#BFE7EE] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary shadow-sm">
            Modern freelancer tools
          </span>
          <h2 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-3xl md:text-[40px] text-[#0C1322] leading-snug tracking-tight">
            Built for the modern freelancer who hates messy client communication.
          </h2>
          <p className="text-[#0C1322] text-lg md:text-2xl leading-relaxed tracking-tight max-w-[946px]">
            Powerful AI designed specifically for freelancers to instantly transform chaotic voice notes, rambling emails, and unclear requests into clean, professional project scopes that impress clients and save hours of work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-[1352px] mx-auto w-full">
          {features.map((feature) => (
            <div key={feature.title} className="group bg-white/90 border border-[#DDE4EE] rounded-[26px] p-7 md:p-8 flex flex-col gap-8 shadow-[0_18px_50px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_70px_rgba(15,23,42,0.09)]">
              <div className="w-[60px] h-[60px] bg-gradient-to-br from-white to-[#F3FBFD] rounded-2xl flex items-center justify-center border border-[#EEF4FA] shadow-sm">
                {feature.icon}
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-2xl text-neutral-800">{feature.title}</h3>
                <p className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] text-neutral-700 text-base md:text-lg leading-7">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ──────────────────────────────────────────────────────────────
function CTASection() {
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

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const socialLinks = [
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@flowixpro?_r=1&_t=ZS-96rnwvQtldB",
      Icon: FaTiktok,
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/share/1BU2mTW12U/?mibextid=wwXIfr",
      Icon: FaFacebookF,
    },
    {
      label: "X",
      href: "https://x.com/flowixpro?s=21",
      Icon: FaXTwitter,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/flowixpro?igsh=MXRmOWRxeGw3aDNhZQ%3D%3D&utm_source=qr",
      Icon: FaInstagram,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/flowixpro/",
      Icon: FaLinkedinIn,
    },
  ];

  return (
    <footer className="bg-white text-neutral-900 py-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/a23c31422abf5acaf5b4af18024ee40d553385e1?width=310"
              alt="FlowixPro Logo"
              className="h-8 w-auto max-w-[150px]"
            />
            <p className="text-neutral-600 text-base leading-6 max-w-xs">
              Turn messy client messages into clear, professional project scopes instantly. Built for modern freelancers.
            </p>
            <div className="flex flex-col gap-3">
              <h4 className="font-poppins font-semibold text-neutral-900 text-xs uppercase tracking-wider">
                Follow Us
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`FlowixPro on ${label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition-colors duration-200 hover:text-neutral-900 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-300"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Links */}
          {[
            { title: "Product", links: ["Features", "Pricing", "Templates", "Demo"] },
            { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
            { title: "Support", links: ["Documentation", "Help Center", "Contact", "Status"] },
          ].map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h4 className="font-poppins font-semibold text-neutral-900 text-sm uppercase tracking-wider">{col.title}</h4>
              <div className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <Link key={link} to="/coming-soon" className="text-neutral-600 hover:text-neutral-900 text-sm transition-colors">{link}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-200 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-sm">© 2024 FlowixPro. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/coming-soon" className="text-neutral-500 hover:text-neutral-900 text-sm transition-colors">Privacy Policy</Link>
            <Link to="/coming-soon" className="text-neutral-500 hover:text-neutral-900 text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function Index() {
  return (
    <div className="min-h-screen font-poppins">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ProblemSection />
      <ComparisonSection />
      <DemoSection />
      <HowItWorksSection />
      <PricingSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </div>
  );
}
