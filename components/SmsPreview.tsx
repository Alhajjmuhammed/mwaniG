"use client";

import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";

export default function SmsPreview() {
  const [read, setRead] = useState(false);

  return (
    <div className="px-5">
      {/* Phone frame */}
      <div className="rounded-3xl bg-seagrass p-4 shadow-[0_12px_40px_rgba(11,61,61,0.3)]">
        <div className="flex items-center gap-2 px-2 pb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-tide text-seagrass">
            <MessageCircle size={16} strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-sm font-semibold text-foam">MwaniGuard</p>
            <p className="font-mono text-[0.65rem] text-foam/50">+255 XXX XXX 000</p>
          </div>
        </div>

        <div className="rounded-2xl rounded-tl-sm bg-white/95 px-4 py-3.5">
          <p className="eyebrow text-coral mb-1.5">⚠ Warning</p>
          <p className="text-[0.925rem] leading-relaxed text-ink">
            Environmental conditions indicate increased risk of Ice-Ice disease in your area.
            Inspect your seaweed farm and remove affected seaweed early.
          </p>
          <p className="mt-2 font-mono text-[0.65rem] text-ink/40">Today, 6:42 AM</p>
        </div>
      </div>

      {/* Action */}
      <button
        onClick={() => setRead(true)}
        disabled={read}
        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl py-4 font-semibold text-base transition-colors ${
          read
            ? "bg-tide/15 text-tide-deep"
            : "bg-seagrass text-foam active:bg-seagrass/90"
        }`}
      >
        {read ? (
          <>
            <Check size={18} strokeWidth={2.5} />
            Marked as read
          </>
        ) : (
          "Mark as read"
        )}
      </button>

      {read && (
        <p className="mt-3 text-center text-xs text-ink/50">
          Logged at {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} — visible to your farm group leader
        </p>
      )}
    </div>
  );
}
