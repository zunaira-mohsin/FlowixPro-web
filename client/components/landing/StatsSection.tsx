const STATS = [
  { label: "Scope Generated", value: "10K+" },
  { label: "Agencies", value: "500+" },
  { label: "Accuracy", value: "98+" },
];

export function StatsSection() {
  return (
    <section className="bg-[#F9FAFA] py-8 md:py-10">
      <div className="max-w-[1100px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 lg:gap-24">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-2">
            <p className="font-poppins text-2xl text-neutral-800 text-center tracking-tight">{s.label}</p>
            <p className="font-poppins font-bold text-6xl md:text-7xl text-neutral-800 tracking-tight leading-none">{s.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
