import {
  LandingContainer,
  LandingSection,
  SECTION_STACK,
  SECTION_SUBTITLE,
  SECTION_TITLE,
  SectionHeader,
} from "./layout";

const FEATURES = [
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

export function FeaturesSection() {
  return (
    <LandingSection>
      <LandingContainer className={SECTION_STACK}>
        <SectionHeader className="max-w-[852px]">
          <h2 className={SECTION_TITLE}>
            Built for the modern freelancer who hates messy client communication.
          </h2>
          <p className={`${SECTION_SUBTITLE} max-w-[946px]`}>
            Powerful AI designed specifically for freelancers to instantly transform chaotic voice notes, rambling emails, and unclear requests into clean, professional project scopes that impress clients and save hours of work.
          </p>
        </SectionHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 w-full max-w-[1352px] mx-auto">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="bg-neutral-50 border-2 border-[#E1E5EC] rounded-xl p-5 sm:p-6 flex flex-col gap-6 sm:gap-9">
              <div className="w-[52px] h-[52px] sm:w-[60px] sm:h-[60px] bg-white rounded-lg flex items-center justify-center">
                {feature.icon}
              </div>
              <div className="flex flex-col gap-3 sm:gap-4">
                <h3 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-xl sm:text-2xl text-neutral-800">
                  {feature.title}
                </h3>
                <p className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] text-neutral-700 text-sm sm:text-base md:text-lg leading-6">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </LandingContainer>
    </LandingSection>
  );
}
