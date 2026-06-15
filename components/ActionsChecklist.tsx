"use client";

import { useState } from "react";
import { Search, Scissors, BarChart3, Clock, Check } from "lucide-react";

const actions = [
  {
    id: "inspect",
    title: "Inspect seaweed today",
    detail: "Walk your lines and check for whitening or bleaching at the base of the thallus.",
    icon: Search,
  },
  {
    id: "remove",
    title: "Remove infected parts",
    detail: "Cut away affected sections immediately to slow spread to healthy lines.",
    icon: Scissors,
  },
  {
    id: "monitor",
    title: "Increase monitoring",
    detail: "Check your farm twice daily until conditions return to normal.",
    icon: BarChart3,
  },
  {
    id: "harvest",
    title: "Consider early harvesting",
    detail: "If disease has spread widely, harvesting now may protect remaining value.",
    icon: Clock,
  },
];

export default function ActionsChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => setDone((d) => ({ ...d, [id]: !d[id] }));
  const completedCount = Object.values(done).filter(Boolean).length;

  return (
    <div className="px-5">
      <div className="mb-4 flex items-center justify-between rounded-2xl bg-seagrass px-4 py-3">
        <span className="text-sm font-medium text-foam">Today&apos;s checklist</span>
        <span className="font-mono text-sm text-tide">
          {completedCount}/{actions.length}
        </span>
      </div>

      <div className="space-y-3">
        {actions.map(({ id, title, detail, icon: Icon }, i) => {
          const checked = !!done[id];
          return (
            <button
              key={id}
              onClick={() => toggle(id)}
              className={`w-full text-left rounded-2xl border px-4 py-4 transition-colors ${
                checked
                  ? "border-tide/30 bg-tide/10"
                  : "border-seagrass/8 bg-white/70"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    checked ? "bg-tide text-seagrass" : "bg-foam-dim text-tide-deep"
                  }`}
                >
                  {checked ? <Check size={18} strokeWidth={2.5} /> : <Icon size={18} strokeWidth={2} />}
                </div>
                <div className="flex-1">
                  <p className="eyebrow text-ink/40 mb-0.5">Step {i + 1}</p>
                  <p
                    className={`text-sm font-semibold ${
                      checked ? "text-tide-deep line-through" : "text-seagrass"
                    }`}
                  >
                    {title}
                  </p>
                  <p className="mt-1 text-xs text-ink/55 leading-relaxed">{detail}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {completedCount === actions.length && (
        <div className="mt-4 rounded-2xl bg-tide/15 px-4 py-3 text-center">
          <p className="text-sm font-semibold text-tide-deep">
            All steps complete. Your farm is in good shape today.
          </p>
        </div>
      )}
    </div>
  );
}
