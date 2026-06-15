"use client";

import { useState, useMemo } from "react";
import { MapPin, ChevronRight, Bell } from "lucide-react";
import TideGauge from "@/components/TideGauge";
import ConditionsGrid from "@/components/ConditionsGrid";
import Link from "next/link";

function computeRisk(
  temp: number,
  salinity: number,
  wave: number,
): "low" | "moderate" | "high" {
  const t = temp > 30 ? 2 : temp >= 28 ? 1 : 0;
  const s = salinity > 38 ? 2 : salinity > 35 ? 1 : 0;
  const w = wave > 1.5 ? 2 : wave > 0.8 ? 1 : 0;
  const score = t + s + w;
  if (score >= 3) return "high";
  if (score >= 1) return "moderate";
  return "low";
}

export default function DashboardPage() {
  const [temperature, setTemperature] = useState(32);
  const [salinity, setSalinity] = useState(38);
  const [waveHeight, setWaveHeight] = useState(0.5);
  const [updatedAt, setUpdatedAt] = useState("6:40 AM");

  const risk = useMemo(
    () => computeRisk(temperature, salinity, waveHeight),
    [temperature, salinity, waveHeight],
  );

  const handleSave = () => {
    setUpdatedAt(
      new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    );
  };

  return (
    <div>
      <header className="px-5 pt-8 pb-5 flex items-start justify-between">
        <div>
          <p className="eyebrow text-tide-deep mb-1">MwaniGuard</p>
          <h1 className="font-display text-3xl font-semibold text-seagrass leading-tight">
            Paje Seaweed Farm
          </h1>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-ink/55">
            <MapPin size={13} />
            Paje, Zanzibar — Plot 4
          </p>
        </div>
        <div className="h-11 w-11 rounded-full bg-seagrass flex items-center justify-center font-display text-foam font-semibold text-lg shrink-0 shadow-sm">
          MS
        </div>
      </header>

      {/* Risk gauge reacts to condition inputs */}
      <section className="px-5">
        <TideGauge risk={risk} />
      </section>

      <section className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-semibold text-seagrass">
            Current conditions
          </h2>
          <span className="font-mono text-[0.68rem] text-ink/40">
            Updated {updatedAt}
          </span>
        </div>
        <ConditionsGrid
          temperature={temperature}
          salinity={salinity}
          waveHeight={waveHeight}
          onTemperatureChange={setTemperature}
          onSalinityChange={setSalinity}
          onWaveHeightChange={setWaveHeight}
          onSave={handleSave}
        />
      </section>

      <section className="px-5 mt-5 pb-4">
        <Link
          href="/alerts"
          className="flex items-center justify-between rounded-2xl bg-coral/10 border border-coral/20 px-4 py-4 active:bg-coral/15 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-coral text-white shadow-sm">
              <Bell size={16} strokeWidth={2.5} />
            </span>
            <div>
              <p className="text-sm font-semibold text-seagrass">New alert sent</p>
              <p className="text-xs text-ink/50 mt-0.5">Ice-Ice disease risk warning</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-coral" />
        </Link>
      </section>
    </div>
  );
}
