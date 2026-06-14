import { CheckIcon } from "./CheckIcon";
import { CountUp } from "./CountUp";

export function DashboardMockup() {
  const items = [
    { label: "Timeline", value: <CountUp end={4} suffix=" Weeks (Oct 24)" duration={2000} /> },
    { label: "Fixed Budget", value: <>{'$'}<CountUp end={3000} suffix=" USD" duration={2500} /></> },
    { label: "Milestones", value: <CountUp end={15} suffix=" Oct – Completion" duration={2000} /> }
  ];

  return (
    <div className="w-full bg-white rounded-lg border border-[#93A3BD] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between gap-2 px-3 sm:px-4 md:px-5 py-2.5 md:py-3 border-b border-[#1BBBD4]">
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#DABB0C]" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#00AC48]" />
          <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#007D8B]" />
        </div>
        <div className="flex items-center gap-2 border border-neutral-700 rounded-lg sm:rounded-xl px-2 sm:px-3 py-1 sm:py-1.5 min-w-0">
          <span className="text-neutral-700 font-poppins text-[10px] sm:text-xs md:text-sm truncate">
            app.flowixpro.com/dashboard
          </span>
        </div>
        <div className="w-6 sm:w-12 shrink-0" />
      </div>

      <div className="p-3 sm:p-4 md:p-5 flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <svg width="14" height="13" viewBox="0 0 14 13" fill="none" className="shrink-0">
              <path d="M13.5 12.45C13.4385 12.5461 13.3364 12.6007 13.1936 12.6137C13.0507 12.6267 12.9226 12.5764 12.8091 12.4629L11.3078 10.9614H3.98081C3.61594 10.9614 3.30356 10.8315 3.04369 10.5716C2.78381 10.3119 2.65387 9.9995 2.65387 9.6345V9.17306H10.8174C11.1902 9.17306 11.5093 9.04031 11.7748 8.77481C12.0403 8.50931 12.1731 8.19012 12.1731 7.81725V2.625H12.6347C12.9996 2.625 13.3119 2.75494 13.5718 3.01481C13.8317 3.27469 13.9616 3.58706 13.9616 3.95194V11.9769C13.9616 12.1153 13.9154 12.2287 13.8231 12.3172C13.7308 12.4057 13.6231 12.45 13.5 12.45ZM1.125 7.60969L2.18663 6.54806H9.31744C9.38469 6.54806 9.43994 6.52644 9.48319 6.48319C9.52644 6.43994 9.54806 6.38462 9.54806 6.31725V1.35581C9.54806 1.28844 9.52644 1.23313 9.48319 1.18988C9.43994 1.14663 9.38469 1.125 9.31744 1.125H1.35581C1.28856 1.125 1.23325 1.14663 1.18987 1.18988C1.14662 1.23313 1.125 1.28844 1.125 1.35581V7.60969ZM0.675563 9.37781C0.501188 9.37781 0.345 9.31437 0.207 9.1875C0.069 9.0605 0 8.89306 0 8.68519V1.35581C0 0.982937 0.13275 0.66375 0.39825 0.39825C0.66375 0.13275 0.982937 0 1.35581 0H9.31744C9.69019 0 10.0093 0.13275 10.2748 0.39825C10.5403 0.66375 10.6731 0.982937 10.6731 1.35581V6.31725C10.6731 6.69012 10.5403 7.00931 10.2748 7.27481C10.0093 7.54031 9.69019 7.67306 9.31744 7.67306H2.65387L1.15256 9.17456C1.08231 9.24469 1.00706 9.29612 0.926812 9.32887C0.846437 9.3615 0.762688 9.37781 0.675563 9.37781Z" fill="#374151"/>
            </svg>
            <span className="text-neutral-700 font-poppins text-xs sm:text-sm font-medium">
              Raw Client Message (WhatsApp)
            </span>
          </div>
          <div className="bg-[#F9F9FA] border border-[#ECEDEF] rounded-tl-none rounded-tr-2xl sm:rounded-tr-3xl rounded-bl-2xl sm:rounded-bl-3xl rounded-br-2xl sm:rounded-br-3xl p-3">
            <p className="text-black font-poppins text-xs sm:text-sm leading-5">
              "Hey! So for the website... we need like 5 pages, maybe a blog? Oh and the logo should be blue but not too blue haha. Can we start Tuesday? Budget is around $3k. Need it done by next month please!! Also can it be SEO friendly?"
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="shrink-0">
              <path d="M0.676125 13.1711C0.484 13.1711 0.323312 13.1061 0.194063 12.9761C0.0646875 12.8461 0 12.6851 0 12.4929V8.42419C0 8.23206 0.065 8.07137 0.195 7.94213C0.325 7.81275 0.486062 7.74806 0.678187 7.74806H4.74694C4.93906 7.74806 5.09975 7.81306 5.229 7.94306C5.35838 8.07306 5.42306 8.23413 5.42306 8.42625V12.495C5.42306 12.6871 5.35806 12.8478 5.22806 12.9771C5.09806 13.1064 4.937 13.1711 4.74488 13.1711H0.676125ZM1.125 12.0461H4.29806V8.87306H1.125V12.0461ZM8.86575 5.29613H4.05731C3.79856 5.29613 3.60456 5.18 3.47531 4.94775C3.34594 4.7155 3.34906 4.48644 3.48469 4.26056L5.88169 0.331688C6.01831 0.110563 6.21188 0 6.46238 0C6.71275 0 6.90575 0.110563 7.04138 0.331688L9.43838 4.26056C9.574 4.48644 9.57713 4.7155 9.44775 4.94775C9.3185 5.18 9.1245 5.29613 8.86575 5.29613ZM4.84031 4.17113H8.08275L6.46163 1.56337L4.84031 4.17113ZM13.9254 14.5701L12.3476 12.9923C12.0995 13.172 11.8271 13.3092 11.5305 13.404C11.2339 13.4987 10.9193 13.5461 10.5866 13.5461C9.726 13.5461 8.99644 13.2468 8.39794 12.6482C7.79931 12.0497 7.5 11.3201 7.5 10.4595C7.5 9.599 7.79931 8.86944 8.39794 8.27081C8.99644 7.67231 9.726 7.37306 10.5866 7.37306C11.4471 7.37306 12.1767 7.67231 12.7753 8.27081C13.3738 8.86944 13.6731 9.599 13.6731 10.4595C13.6731 10.7845 13.6257 11.0941 13.5309 11.3884C13.4363 11.6826 13.3053 11.9538 13.1379 12.2019L14.7159 13.7798C14.8197 13.8836 14.8728 14.0142 14.8753 14.1714C14.8777 14.3286 14.8246 14.4614 14.7159 14.5701C14.6072 14.6788 14.4754 14.7332 14.3207 14.7332C14.1659 14.7332 14.0342 14.6788 13.9254 14.5701ZM11.9792 11.8523C12.3584 11.4731 12.5481 11.009 12.5481 10.4599C12.5481 9.91062 12.3585 9.44631 11.9794 9.06694C11.6001 8.68769 11.1359 8.49806 10.5868 8.49806C10.0376 8.49806 9.57331 8.68763 9.19406 9.06675C8.81469 9.446 8.625 9.91019 8.625 10.4593C8.625 11.0086 8.81463 11.4728 9.19388 11.8521C9.573 12.2314 10.0371 12.4211 10.5863 12.4211C11.1355 12.4211 11.5998 12.2315 11.9792 11.8523Z" fill="#374151"/>
            </svg>
            <span className="text-neutral-700 font-poppins text-xs sm:text-sm font-medium">
              PROFESSIONAL PRODUCT SCOPE
            </span>
          </div>
          <button className="self-start sm:self-auto flex items-center gap-1.5 border border-neutral-300 bg-[#F6F5F5] rounded-full px-2.5 py-1.5 text-[10px] sm:text-xs text-neutral-700 font-poppins font-medium">
            <svg width="9" height="11" viewBox="0 0 9 11" fill="none">
              <path d="M2.88609 8.15625C2.61141 8.15625 2.37891 8.06109 2.18859 7.87078C1.99828 7.68047 1.90313 7.44797 1.90313 7.17329V0.982964C1.90313 0.70828 1.99828 0.475781 2.18859 0.285469C2.37891 0.0951563 2.61141 0 2.88609 0H7.44516C7.71985 0 7.95234 0.0951563 8.14266 0.285469C8.33297 0.475781 8.42813 0.70828 8.42813 0.982964V7.17329C8.42813 7.44797 8.33297 7.68047 8.14266 7.87078C7.95234 8.06109 7.71985 8.15625 7.44516 8.15625H2.88609ZM2.88609 7.34062H7.44516C7.48703 7.34062 7.52536 7.32318 7.56016 7.28829C7.59506 7.25349 7.6125 7.21515 7.6125 7.17329V0.982964C7.6125 0.941095 7.59506 0.902761 7.56016 0.867961C7.52536 0.83307 7.48703 0.815625 7.44516 0.815625H2.88609C2.84422 0.815625 2.80589 0.83307 2.77109 0.867961C2.7362 0.902761 2.71875 0.941095 2.71875 0.982964V7.17329C2.71875 7.21515 2.7362 7.25349 2.77109 7.28829C2.80589 7.32318 2.84422 7.34062 2.88609 7.34062ZM0.982964 10.0594C0.70828 10.0594 0.475781 9.96422 0.285469 9.77391C0.0951563 9.58359 0 9.3511 0 9.07641V2.47828C0 2.36255 0.0390593 2.26562 0.117178 2.18751C0.195206 2.10948 0.292084 2.07046 0.407813 2.07046C0.523541 2.07046 0.620464 2.10948 0.698583 2.18751C0.776611 2.26562 0.815625 2.36255 0.815625 2.47828V9.07641C0.815625 9.11828 0.83307 9.15661 0.867961 9.19141C0.902761 9.22631 0.941095 9.24375 0.982964 9.24375H5.94985C6.06558 9.24375 6.1625 9.28276 6.24062 9.36079C6.31865 9.43891 6.35766 9.53583 6.35766 9.65156C6.35766 9.76729 6.31865 9.86417 6.24062 9.9422C6.1625 10.0203 6.06558 10.0594 5.94985 10.0594H0.982964Z" fill="#374151"/>
            </svg>
            Copy Markdown
          </button>
        </div>

        <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-2 sm:gap-2.5">
          {items.map((item) => (
            <div key={item.label} className="border border-brand-primary rounded-lg sm:rounded-xl p-2 sm:p-2.5 bg-white flex flex-col gap-1 sm:gap-1.5">
              <span className="text-neutral-700 font-poppins text-[11px] md:text-xs font-medium">{item.label}</span>
              <span className="text-neutral-800 font-poppins text-[11px] md:text-xs font-semibold leading-tight">{item.value}</span>
            </div>
          ))}
        </div>

        <div className="border border-brand-primary rounded-lg sm:rounded-xl p-3 bg-white flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <CheckIcon color="#374151" />
            <span className="text-neutral-700 font-poppins text-xs font-medium">Deliverables</span>
          </div>
          <p className="text-neutral-800 font-poppins text-xs sm:text-sm font-medium leading-5">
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
