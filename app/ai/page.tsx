import { Sparkles } from "lucide-react";
import AIForecast from "@/components/AIForecast";
import AIRecommendations from "@/components/AIRecommendations";

export default function AIPage() {
  return (
    <div>
      {/* Header */}
      <header className="px-5 pt-8 pb-5">
        <p className="eyebrow text-tide-deep mb-1">AI Predictions</p>
        <h1 className="font-display text-3xl font-semibold text-seagrass leading-tight">
          Smart Forecast
        </h1>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink/55">
          <Sparkles size={13} className="text-tide" />
          Analyzing ocean + weather data · Updated 6:40 AM
        </p>
      </header>

      {/* 7-day forecast */}
      <AIForecast />

      {/* AI recommendations */}
      <AIRecommendations />

      {/* Scheduled SMS preview */}
      <section className="px-5 mt-2 pb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-semibold text-seagrass">
            Next SMS scheduled
          </h2>
          <span className="font-mono text-[0.65rem] text-ink/40">Tonight 7:00 PM</span>
        </div>

        <div className="rounded-3xl bg-seagrass p-4 shadow-[0_8px_32px_rgba(11,61,61,0.25)]">
          {/* Sender row */}
          <div className="flex items-center gap-2 px-1 pb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-tide text-seagrass">
              <Sparkles size={15} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-sm font-semibold text-foam">MwaniGuard AI</p>
              <p className="font-mono text-[0.62rem] text-foam/45">+255 XXX XXX 000</p>
            </div>
            <span className="ml-auto rounded-full bg-tide/20 px-2.5 py-0.5 font-mono text-[0.6rem] text-tide">
              SCHEDULED
            </span>
          </div>

          {/* Message bubble */}
          <div className="rounded-2xl rounded-tl-sm bg-white/95 px-4 py-3.5">
            <p className="eyebrow text-coral mb-1.5">⚠ Evening Update</p>
            <p className="text-[0.925rem] leading-relaxed text-ink">
              Risk remains HIGH overnight. If you haven&apos;t inspected your lines
              today, do so at first light tomorrow. Conditions ease from Wednesday
              — harvest window opens Friday.
            </p>
            <p className="mt-2 font-mono text-[0.62rem] text-ink/40">
              Tonight, 7:00 PM · Predicted by AI
            </p>
          </div>
        </div>

        <p className="mt-3 text-center text-xs text-ink/40">
          This SMS will be sent automatically to your registered number.
        </p>
      </section>
    </div>
  );
}
