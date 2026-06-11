import {
  LandingContainer,
  LandingSection,
  SECTION_STACK,
  SECTION_SUBTITLE,
  SECTION_TITLE,
  SectionHeader,
} from "./layout";

const STEPS = [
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

export function HowItWorksSection() {
  return (
    <LandingSection>
      <LandingContainer className={SECTION_STACK}>
        <SectionHeader>
          <h2 className={SECTION_TITLE}>
            Achieve perfect clarity by transforming messy client messages in just 3 simple steps.
          </h2>
          <p className={`${SECTION_SUBTITLE} max-w-[1102px]`}>
            Paste the chaotic message, watch our tool instantly organize it, and receive a clean, professional project scope with clear requirements, timeline, and deliverables — all in seconds.
          </p>
        </SectionHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
          {STEPS.map((step) => (
            <div key={step.title} className="bg-neutral-50 border border-neutral-300 rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col gap-8 sm:gap-12 lg:gap-16">
              <div className="w-[38px] h-[38px] flex items-center justify-center">
                {step.icon}
              </div>
              <div className="flex flex-col gap-3 sm:gap-4">
                <h3 className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] font-medium text-xl sm:text-2xl text-neutral-800">
                  {step.title}
                </h3>
                <p className="font-['SF_Pro_Display',_-apple-system,_Roboto,_Helvetica,_sans-serif] text-neutral-700 text-sm sm:text-base md:text-lg leading-6">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </LandingContainer>
    </LandingSection>
  );
}
