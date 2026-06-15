# MwaniGuard — MVP Demo

A mobile-first early-warning dashboard for seaweed farmers (Ice-Ice disease risk), built with Next.js 14 (App Router) + TypeScript + Tailwind.

## Run it

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 and resize your browser to a phone width (or open dev tools device toolbar) for the intended mobile view.

## Pages

- `/` — Dashboard: farm name, animated tide-gauge risk indicator, live conditions (temp, salinity, waves)
- `/alerts` — SMS alert preview with interactive "Mark as read"
- `/actions` — Recommended actions checklist (tap to complete)
- `/reports` — Community reports from real farmer interviews (Miza Salum Faki, Said Sheha)

## Design notes

- Color system: deep seagrass (#0B3D3D), sea-foam background (#E8F4F1), tide teal, amber caution, coral high-risk
- Typography: Fraunces (display) + Inter (body) + JetBrains Mono (data readouts)
- Signature element: animated "tide gauge" on the dashboard — water level and color rise with risk level
- Bottom tab navigation mimics a native installed app for the demo

## Customizing data

All data is currently static/hardcoded for the demo:
- Risk level: `app/page.tsx` — `<TideGauge risk="high" />` (try "low" or "moderate")
- Conditions: `components/ConditionsGrid.tsx`
- SMS text: `components/SmsPreview.tsx`
- Action steps: `components/ActionsChecklist.tsx`
- Farmer quotes: `app/reports/page.tsx`
