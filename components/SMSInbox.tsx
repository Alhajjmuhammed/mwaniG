"use client";

import { useState } from "react";
import { ChevronDown, AlertTriangle, TrendingDown, Leaf, Thermometer } from "lucide-react";

type MsgType = "danger" | "warn" | "ok" | "info";

interface Msg {
  id: string;
  type: MsgType;
  tag: string;
  preview: string;
  full: string;
  time: string;
  read: boolean;
  Icon: React.ElementType;
}

const MESSAGES: Msg[] = [
  {
    id: "1",
    type: "danger",
    tag: "HIGH RISK",
    preview:
      "Conditions favor Ice-Ice spread today. Inspect your farm immediately.",
    full: "Environmental conditions indicate HIGH risk of Ice-Ice disease in your area. Temperature at 32°C (above the 29°C safe threshold) combined with high salinity at 38 ppt creates dangerous conditions.\n\nInspect your seaweed farm today and remove any affected seaweed. Check again tomorrow morning.\n\nMwaniGuard AI · Plot 4 Paje",
    time: "Today, 6:42 AM",
    read: false,
    Icon: AlertTriangle,
  },
  {
    id: "2",
    type: "warn",
    tag: "FORECAST UPDATE",
    preview: "Conditions improving from Thursday. Risk dropping to moderate.",
    full: "AI forecast shows risk conditions improving from Thursday onwards. Temperature is expected to drop to 28–29°C and salinity should stabilize around 35 ppt.\n\nIf you take protective action today, you can protect most of your harvest. Risk drops to LOW by Friday.\n\nMwaniGuard AI · Plot 4 Paje",
    time: "Yesterday, 2:15 PM",
    read: true,
    Icon: TrendingDown,
  },
  {
    id: "3",
    type: "ok",
    tag: "HARVEST TIP",
    preview: "Optimal harvest window approaching in 5–7 days. Plan now.",
    full: "Based on current growth rates and predicted ocean conditions, your seaweed will reach optimal harvest weight in approximately 5–7 days.\n\nWe recommend planning your harvest crew now. Conditions are forecast to be stable and safe from Sunday onwards.\n\nMwaniGuard AI · Plot 4 Paje",
    time: "Mon 13 Jun, 8:00 AM",
    read: true,
    Icon: Leaf,
  },
  {
    id: "4",
    type: "danger",
    tag: "TEMPERATURE ALERT",
    preview: "32°C water temp exceeds safe threshold of 29°C. Risk rising.",
    full: "Water temperature at your farm location has risen to 32°C, exceeding the 29°C safe limit for Kappaphycus cultivation. This significantly increases Ice-Ice disease risk.\n\nReduce line density if possible and inspect your farm at sunrise tomorrow.\n\nMwaniGuard AI · Plot 4 Paje",
    time: "Sun 12 Jun, 11:30 AM",
    read: true,
    Icon: Thermometer,
  },
];

const typeStyle = {
  danger: {
    dot: "bg-coral",
    icon: "bg-coral/15 text-coral",
    tag: "text-coral",
    tagBg: "bg-coral/10",
  },
  warn: {
    dot: "bg-amber",
    icon: "bg-amber/15 text-amber-600",
    tag: "text-amber-700",
    tagBg: "bg-amber/10",
  },
  ok: {
    dot: "bg-tide",
    icon: "bg-tide/15 text-tide-deep",
    tag: "text-tide-deep",
    tagBg: "bg-tide/10",
  },
  info: {
    dot: "bg-seagrass/40",
    icon: "bg-seagrass/10 text-seagrass",
    tag: "text-seagrass",
    tagBg: "bg-seagrass/8",
  },
};

export default function SMSInbox() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [readMap, setReadMap] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
    setReadMap((prev) => ({ ...prev, [id]: true }));
  };

  const unreadCount = MESSAGES.filter((m) => !m.read && !readMap[m.id]).length;

  return (
    <div className="px-5 pb-4">
      {/* Unread banner */}
      {unreadCount > 0 && (
        <div className="mb-4 flex items-center justify-between rounded-2xl bg-coral/10 border border-coral/20 px-4 py-3">
          <p className="text-sm font-semibold text-seagrass">
            {unreadCount} unread message{unreadCount > 1 ? "s" : ""}
          </p>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-coral text-white font-mono text-xs font-bold">
            {unreadCount}
          </span>
        </div>
      )}

      <div className="space-y-2.5">
        {MESSAGES.map((msg) => {
          const s = typeStyle[msg.type];
          const isExpanded = expanded === msg.id;
          const isRead = msg.read || !!readMap[msg.id];

          return (
            <button
              key={msg.id}
              onClick={() => toggle(msg.id)}
              className={`w-full text-left rounded-2xl border px-4 py-4 transition-colors ${
                isRead
                  ? "border-seagrass/8 bg-white/70"
                  : "border-coral/20 bg-coral/5"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${s.icon}`}
                >
                  <msg.Icon size={16} strokeWidth={2} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Tag + time */}
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5">
                      {!isRead && (
                        <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${s.dot}`} />
                      )}
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[0.58rem] font-semibold ${s.tag} ${s.tagBg}`}
                      >
                        {msg.tag}
                      </span>
                    </div>
                    <span className="font-mono text-[0.6rem] text-ink/40 shrink-0">
                      {msg.time}
                    </span>
                  </div>

                  {/* Preview */}
                  <p
                    className={`text-sm leading-snug ${
                      !isRead
                        ? "font-semibold text-seagrass"
                        : "font-normal text-ink/70"
                    }`}
                  >
                    {msg.preview}
                  </p>

                  {/* Expanded full SMS */}
                  {isExpanded && (
                    <div className="mt-3 pt-3 border-t border-seagrass/8">
                      <div className="rounded-2xl bg-seagrass p-4">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-tide text-seagrass">
                            <msg.Icon size={13} strokeWidth={2.5} />
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-foam">
                              MwaniGuard AI
                            </p>
                            <p className="font-mono text-[0.58rem] text-foam/45">
                              +255 XXX XXX 000
                            </p>
                          </div>
                        </div>
                        <div className="rounded-xl rounded-tl-sm bg-white/95 px-3 py-3">
                          <p className="text-[0.85rem] leading-relaxed text-ink whitespace-pre-line">
                            {msg.full}
                          </p>
                          <p className="mt-2 font-mono text-[0.6rem] text-ink/40">
                            {msg.time}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Chevron */}
                <ChevronDown
                  size={15}
                  className={`shrink-0 mt-1 text-ink/30 transition-transform duration-200 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* From number footer */}
      <p className="mt-5 text-center font-mono text-[0.62rem] text-ink/35">
        Messages delivered via MwaniGuard · +255 XXX XXX 000
      </p>
    </div>
  );
}
