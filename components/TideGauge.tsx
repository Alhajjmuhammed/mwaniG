type RiskLevel = "low" | "moderate" | "high";

const riskConfig: Record<
  RiskLevel,
  { color: string; deep: string; label: string; waterLevel: number }
> = {
  low: { color: "#2DA8A0", deep: "#1E7A74", label: "LOW RISK", waterLevel: 0.25 },
  moderate: { color: "#F4B942", deep: "#D9A02E", label: "MODERATE RISK", waterLevel: 0.5 },
  high: { color: "#E85D4C", deep: "#C9483A", label: "HIGH RISK", waterLevel: 0.78 },
};

export default function TideGauge({ risk }: { risk: RiskLevel }) {
  const cfg = riskConfig[risk];
  const waterY = 220 - cfg.waterLevel * 220;

  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-seagrass">
      <svg
        viewBox="0 0 400 220"
        className="wave-svg"
        preserveAspectRatio="none"
        role="img"
        aria-label={`Risk gauge showing ${cfg.label.toLowerCase()}`}
      >
        <defs>
          <linearGradient id="waterFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={cfg.color} stopOpacity="0.85" />
            <stop offset="100%" stopColor={cfg.deep} stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* grid lines suggesting depth markers */}
        {[40, 80, 120, 160, 200].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#E8F4F1" strokeOpacity="0.06" strokeWidth="1" />
        ))}

        {/* animated water */}
        <g className="animate-tide-rise">
          <path
            d={`M0,${waterY + 14} C 60,${waterY - 6} 120,${waterY + 18} 200,${waterY + 4} C 280,${waterY - 10} 340,${waterY + 14} 400,${waterY} L400,220 L0,220 Z`}
            fill="url(#waterFill)"
          />
          <path
            d={`M0,${waterY + 14} C 60,${waterY - 6} 120,${waterY + 18} 200,${waterY + 4} C 280,${waterY - 10} 340,${waterY + 14} 400,${waterY}`}
            fill="none"
            stroke={cfg.color}
            strokeOpacity="0.5"
            strokeWidth="2"
          />
        </g>
      </svg>

      <div className="absolute inset-0 flex flex-col justify-between p-5">
        <div className="flex items-center justify-between">
          <span className="eyebrow text-foam/70">Risk status</span>
          <span
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${
              risk === "high"
                ? "bg-coral text-white"
                : risk === "moderate"
                ? "bg-amber text-seagrass"
                : "bg-tide text-seagrass"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full bg-current ${
                risk === "high" ? "animate-pulse-soft" : ""
              }`}
            />
            {cfg.label}
          </span>
        </div>

        <div>
          <p className="font-display text-2xl font-semibold text-white leading-snug max-w-[14rem]">
            {risk === "high"
              ? "Conditions favor Ice-Ice spread today."
              : risk === "moderate"
              ? "Keep an eye on changing conditions."
              : "Conditions look stable today."}
          </p>
        </div>
      </div>
    </div>
  );
}

export type { RiskLevel };
