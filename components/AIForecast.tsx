const days = [
  { day: "Mon", date: "15", risk: "high" as const, today: true },
  { day: "Tue", date: "16", risk: "high" as const },
  { day: "Wed", date: "17", risk: "moderate" as const },
  { day: "Thu", date: "18", risk: "moderate" as const },
  { day: "Fri", date: "19", risk: "low" as const },
  { day: "Sat", date: "20", risk: "low" as const },
  { day: "Sun", date: "21", risk: "low" as const },
];

const riskStyle = {
  high: {
    dot: "bg-coral",
    label: "HIGH",
    text: "text-coral",
    activeBg: "bg-coral/15 border-coral/30",
  },
  moderate: {
    dot: "bg-amber",
    label: "MOD",
    text: "text-amber-500",
    activeBg: "bg-amber/15 border-amber/30",
  },
  low: {
    dot: "bg-tide",
    label: "LOW",
    text: "text-tide",
    activeBg: "bg-tide/15 border-tide/30",
  },
};

export default function AIForecast() {
  return (
    <section className="px-5 mb-6">
      <div className="rounded-3xl bg-seagrass p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="eyebrow text-foam/60">7-Day Risk Forecast</span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-tide animate-pulse-soft" />
            <span className="font-mono text-[0.6rem] text-foam/50">AI · Live</span>
          </span>
        </div>

        {/* Day cards */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-none">
          {days.map(({ day, date, risk, today }) => {
            const s = riskStyle[risk];
            return (
              <div
                key={day}
                className={`flex-shrink-0 flex flex-col items-center gap-1.5 rounded-2xl border px-2.5 py-3 w-[2.9rem] transition-colors ${
                  today
                    ? s.activeBg + " ring-1 ring-foam/15"
                    : "border-foam/8 bg-foam/5"
                }`}
              >
                <span
                  className={`eyebrow text-[0.55rem] ${
                    today ? s.text : "text-foam/35"
                  }`}
                >
                  {day}
                </span>
                <span
                  className={`font-display text-base font-semibold leading-none ${
                    today ? "text-white" : "text-foam/40"
                  }`}
                >
                  {date}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${s.dot} ${
                    today ? "" : "opacity-40"
                  }`}
                />
                <span
                  className={`font-mono text-[0.55rem] font-semibold ${
                    today ? s.text : "text-foam/35"
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* AI summary */}
        <div className="mt-4 rounded-2xl bg-foam/8 px-3 py-3">
          <p className="font-mono text-[0.62rem] text-tide mb-1">AI Analysis</p>
          <p className="text-xs text-foam/70 leading-relaxed">
            Peak risk today and tomorrow. Conditions ease from Wednesday as
            temperatures drop. Optimal harvest window opens Friday–Sunday.
          </p>
        </div>
      </div>
    </section>
  );
}
