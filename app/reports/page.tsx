import PageHeader from "@/components/PageHeader";
import { Quote } from "lucide-react";

const reports = [
  {
    name: "Miza Salum Faki",
    role: "Seaweed farmer, Paje",
    initials: "MF",
    quote:
      "Strong waves have been causing losses on my farm — sometimes whole lines are swept away before I can react.",
    tag: "Wave damage",
  },
  {
    name: "Said Sheha",
    role: "Seaweed farmer, Paje",
    initials: "SS",
    quote:
      "Disease is common during the Kaskazi season. We lose a lot of our crop and don't always know it's coming.",
    tag: "Disease pattern",
  },
];

export default function ReportsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Community reports"
        title="From the field"
        sub="Real accounts from farmers we interviewed in Paje"
      />

      <div className="px-5 space-y-4">
        {reports.map((r) => (
          <div
            key={r.name}
            className="rounded-2xl border border-seagrass/8 bg-white/70 px-4 py-4"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-seagrass font-display text-sm font-semibold text-foam">
                {r.initials}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-seagrass">{r.name}</p>
                <p className="text-xs text-ink/50">{r.role}</p>
              </div>
              <span className="rounded-full bg-amber/20 px-2.5 py-1 text-[0.65rem] font-semibold text-amber-700 font-mono">
                {r.tag}
              </span>
            </div>
            <div className="flex gap-2">
              <Quote size={16} className="text-tide-deep shrink-0 mt-0.5" />
              <p className="text-sm leading-relaxed text-ink/80 italic">{r.quote}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 mt-6">
        <div className="rounded-2xl bg-seagrass px-4 py-4 text-center">
          <p className="text-sm text-foam/85 leading-relaxed">
            MwaniGuard is being built directly from farmer interviews in Paje —
            this is what we&apos;re hearing on the ground.
          </p>
        </div>
      </div>
    </div>
  );
}
