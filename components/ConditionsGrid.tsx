"use client";

import { useState, useEffect, useRef } from "react";
import { Thermometer, Droplets, Waves, Pencil, Check } from "lucide-react";

interface Props {
  temperature: number;
  salinity: number;
  waveHeight: number;
  onTemperatureChange: (v: number) => void;
  onSalinityChange: (v: number) => void;
  onWaveHeightChange: (v: number) => void;
  onSave: () => void;
}

// ── Classification helpers ───────────────────────────────────────────────────

function getTempInfo(t: number) {
  if (t > 30) return { flag: "danger" as const, note: "Above safe range" };
  if (t >= 28) return { flag: "warn" as const, note: "Near safe limit" };
  return { flag: "ok" as const, note: "Within safe range" };
}

function getSalinityInfo(ppt: number) {
  const label =
    ppt > 40 ? "Extreme" : ppt > 37 ? "Very High" : ppt > 35 ? "High" : ppt >= 32 ? "Moderate" : "Low";
  const flag = ppt > 38 ? ("danger" as const) : ppt > 35 ? ("warn" as const) : ("ok" as const);
  return { label, note: `${ppt} ppt`, flag };
}

function getWaveInfo(m: number) {
  const label =
    m > 2 ? "Dangerous" : m > 1.5 ? "Rough" : m > 0.8 ? "Choppy" : m > 0.4 ? "Moderate" : "Calm";
  const flag = m > 1.5 ? ("danger" as const) : m > 0.8 ? ("warn" as const) : ("ok" as const);
  return { label, note: `${m.toFixed(1)}m swell`, flag };
}

// ── Flag → visual styles ─────────────────────────────────────────────────────

const flagStyles = {
  danger: {
    card: "border-coral/25 bg-coral/5",
    icon: "bg-coral/15 text-coral",
    badge: "bg-coral/10 text-coral",
  },
  warn: {
    card: "border-seagrass/8 bg-white/70",
    icon: "bg-amber/20 text-amber-600",
    badge: "bg-amber/15 text-amber-700",
  },
  ok: {
    card: "border-seagrass/8 bg-white/70",
    icon: "bg-tide/15 text-tide-deep",
    badge: "bg-tide/10 text-tide-deep",
  },
};

// ── Shared number input ──────────────────────────────────────────────────────

function ConditionInput({
  value,
  unit,
  onChange,
}: {
  value: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  const [raw, setRaw] = useState(String(value));
  const focused = useRef(false);

  // Sync display when parent changes from outside (e.g. initial load)
  useEffect(() => {
    if (!focused.current) setRaw(String(value));
  }, [value]);

  return (
    <div className="flex items-baseline gap-1">
      <input
        type="text"
        inputMode="decimal"
        value={raw}
        onChange={(e) => {
          const str = e.target.value;
          setRaw(str);
          const v = parseFloat(str);
          if (!isNaN(v)) onChange(v);
        }}
        onFocus={() => {
          focused.current = true;
        }}
        onBlur={() => {
          focused.current = false;
          // Reset to last valid number if field is left empty or invalid
          if (isNaN(parseFloat(raw))) setRaw(String(value));
        }}
        className="font-display text-xl font-semibold text-seagrass bg-transparent border-b-2 border-seagrass/25 focus:border-seagrass outline-none w-16 transition-colors"
      />
      <span className="font-mono text-base text-ink/65">{unit}</span>
    </div>
  );
}

// ── Main component ───────────────────────────────────────────────────────────

export default function ConditionsGrid({
  temperature,
  salinity,
  waveHeight,
  onTemperatureChange,
  onSalinityChange,
  onWaveHeightChange,
  onSave,
}: Props) {
  const [editing, setEditing] = useState(false);

  const tempInfo = getTempInfo(temperature);
  const salinityInfo = getSalinityInfo(salinity);
  const waveInfo = getWaveInfo(waveHeight);

  const rows = [
    {
      label: "Temperature",
      Icon: Thermometer,
      displayValue: `${temperature}`,
      displayUnit: "°C",
      info: tempInfo,
      input: (
        <ConditionInput value={temperature} unit="°C" onChange={onTemperatureChange} />
      ),
    },
    {
      label: "Salinity",
      Icon: Droplets,
      displayValue: salinityInfo.label,
      displayUnit: "",
      info: salinityInfo,
      input: (
        <ConditionInput value={salinity} unit="ppt" onChange={onSalinityChange} />
      ),
    },
    {
      label: "Wave condition",
      Icon: Waves,
      displayValue: waveInfo.label,
      displayUnit: "",
      info: waveInfo,
      input: (
        <ConditionInput value={waveHeight} unit="m" onChange={onWaveHeightChange} />
      ),
    },
  ];

  const handleToggle = () => {
    if (editing) onSave();
    setEditing((e) => !e);
  };

  return (
    <div>
      {/* Edit / Save button */}
      <div className="flex items-center justify-between mb-2.5">
        {editing ? (
          <p className="font-mono text-[0.62rem] text-ink/40">
            Adjust values to simulate conditions
          </p>
        ) : (
          <span />
        )}
        <button
          onClick={handleToggle}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[0.65rem] font-semibold transition-colors ${
            editing
              ? "bg-seagrass text-foam"
              : "bg-seagrass/8 text-seagrass hover:bg-seagrass/15"
          }`}
        >
          {editing ? (
            <Check size={11} strokeWidth={2.5} />
          ) : (
            <Pencil size={11} strokeWidth={2} />
          )}
          {editing ? "Save" : "Edit"}
        </button>
      </div>

      {/* Condition cards */}
      <div className="grid grid-cols-1 gap-2.5">
        {rows.map(({ label, Icon, displayValue, displayUnit, info, input }) => {
          const s = flagStyles[info.flag];
          return (
            <div
              key={label}
              className={`flex items-center gap-4 rounded-2xl border px-4 py-3.5 transition-colors ${s.card}`}
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${s.icon}`}
              >
                <Icon size={20} strokeWidth={2} />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs text-ink/50 font-medium leading-none mb-1">
                  {label}
                </p>
                {editing ? (
                  input
                ) : (
                  <p className="font-display text-xl font-semibold text-seagrass leading-tight">
                    {displayValue}
                    {displayUnit && (
                      <span className="font-mono text-base font-normal text-ink/65">
                        {displayUnit}
                      </span>
                    )}
                  </p>
                )}
              </div>

              <span
                className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[0.65rem] font-medium ${s.badge}`}
              >
                {info.note}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
