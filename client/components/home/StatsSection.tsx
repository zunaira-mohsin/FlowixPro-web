import { LANDING_CONTAINER } from "./layout";
import { CountUp } from "./CountUp";

const STATS = [
  { label: "Scope Generated", value: "10K+" },
  { label: "Agencies", value: "500+" },
  { label: "Accuracy", value: "98+" },
];

export function StatsSection() {
  return (
    <section className="bg-[#F9FAFA] py-8 sm:py-10 md:py-12">
      <div className={`${LANDING_CONTAINER} flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12 md:gap-16 lg:gap-24`}>
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-1 sm:gap-2">
            <p className="font-poppins font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#1698ac] tracking-tight leading-none">
              {(() => {
                switch (s.label) {
                  case "Scope Generated":
                    return <CountUp end={10} suffix="K+" duration={2000} />;
                  case "Agencies":
                    return <CountUp end={500} suffix="+" duration={2000} />;
                  case "Accuracy":
                    return <CountUp end={98} suffix="+" duration={2000} />;
                  default:
                    return s.value;
                }
              })()}
            </p>
            <p className="font-poppins text-lg sm:text-xl md:text-2xl text-neutral-800 text-center tracking-tight">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

