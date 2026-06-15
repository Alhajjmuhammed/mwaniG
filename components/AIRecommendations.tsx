const recs = [
  {
    id: "r1",
    urgency: "urgent" as const,
    tag: "Urgent",
    title: "Harvest at-risk lines within 48 hours",
    detail:
      "Today's temperature and salinity combination is damaging thallus integrity. Delay risks total loss on affected lines.",
    confidence: 92,
  },
  {
    id: "r2",
    urgency: "high" as const,
    tag: "Farm",
    title: "Move lines to deeper, cooler water",
    detail:
      "Relocating lines 0.5 m deeper can significantly reduce heat and salinity exposure at the surface.",
    confidence: 85,
  },
  {
    id: "r3",
    urgency: "medium" as const,
    tag: "Monitor",
    title: "Check farm twice daily until Thursday",
    detail:
      "Log temperature and salinity at 7 AM and 4 PM. This data improves next week's forecast accuracy by up to 30%.",
    confidence: 97,
  },
  {
    id: "r4",
    urgency: "low" as const,
    tag: "Logistics",
    title: "Book harvest crew for Friday–Sunday",
    detail:
      "Conditions become optimal from Friday. Having your crew ready means you can act immediately at peak timing.",
    confidence: 78,
  },
];

const urgencyStyle = {
  urgent: {
    card: "border-coral/25 bg-coral/5",
    badge: "bg-coral text-white",
    bar: "bg-coral",
    conf: "text-coral",
  },
  high: {
    card: "border-amber/25 bg-amber/5",
    badge: "bg-amber/20 text-amber-700",
    bar: "bg-amber",
    conf: "text-amber-600",
  },
  medium: {
    card: "border-seagrass/8 bg-white/70",
    badge: "bg-tide/15 text-tide-deep",
    bar: "bg-tide",
    conf: "text-tide-deep",
  },
  low: {
    card: "border-seagrass/8 bg-white/70",
    badge: "bg-seagrass/10 text-seagrass",
    bar: "bg-seagrass/40",
    conf: "text-ink/40",
  },
};

export default function AIRecommendations() {
  return (
    <section className="px-5 pb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-lg font-semibold text-seagrass">
          AI Recommendations
        </h2>
        <span className="font-mono text-[0.65rem] text-ink/40">
          {recs.length} actions
        </span>
      </div>

      <div className="space-y-2.5">
        {recs.map(({ id, urgency, tag, title, detail, confidence }) => {
          const s = urgencyStyle[urgency];
          return (
            <div key={id} className={`rounded-2xl border px-4 py-4 ${s.card}`}>
              {/* Top row: badge + confidence bar */}
              <div className="flex items-center justify-between gap-3 mb-2.5">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[0.6rem] font-semibold ${s.badge}`}
                >
                  {tag}
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="h-1 w-14 rounded-full bg-seagrass/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${s.bar} transition-all`}
                      style={{ width: `${confidence}%` }}
                    />
                  </div>
                  <span className={`font-mono text-[0.6rem] ${s.conf}`}>
                    {confidence}%
                  </span>
                </div>
              </div>

              <p className="text-sm font-semibold text-seagrass mb-1 leading-snug">
                {title}
              </p>
              <p className="text-xs text-ink/55 leading-relaxed">{detail}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
