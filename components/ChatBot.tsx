"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
  time: string;
}

const SUGGESTIONS = [
  "What's the current risk?",
  "When should I harvest?",
  "What is Ice-Ice disease?",
  "Show me the forecast",
];

function getBotResponse(input: string): string {
  const msg = input.toLowerCase();

  if (msg.match(/\b(hello|hi|hey|good morning|good afternoon|greet)\b/)) {
    return "Hello! I'm MwaniGuard AI, your seaweed farm assistant.\n\nI'm currently monitoring Plot 4 in Paje. Today's conditions are HIGH RISK — temperature 32°C and salinity at 38 ppt. How can I help you?";
  }

  if (msg.match(/\b(temperature|temp|hot|heat|warm|celsius|degree)\b/)) {
    return "Current water temperature: 32°C 🌡\n\nThis is above the safe threshold of 29°C for Kappaphycus alvarezii. At this temperature, Ice-Ice disease risk increases significantly.\n\nExpected to drop to 28–29°C by Wednesday.";
  }

  if (msg.match(/\b(salinity|salt|ppt|salty|saline)\b/)) {
    return "Current salinity: 38 ppt ⚠\n\nSafe range is 28–35 ppt. Your farm is 3 ppt above the danger threshold. Combined with the high temperature, this is the main driver of today's HIGH RISK status.\n\nExpected to stabilize around 35 ppt by Thursday.";
  }

  if (msg.match(/\b(ice.?ice|disease|bleach|white|infect|sick|ill)\b/)) {
    return "Ice-Ice disease causes seaweed to turn white or glassy due to environmental stress — primarily high temperature and salinity.\n\nHow to respond:\n• Inspect lines at sunrise daily\n• Remove infected sections immediately\n• Separate affected from healthy lines\n• Consider early harvest if spread is wide\n\nEarly action prevents total loss.";
  }

  if (msg.match(/\b(harvest|pick|collect|when|ready|cut)\b/)) {
    return "Harvest timing:\n\n🔴 At-risk lines → harvest within 48 hours to avoid total loss\n\n🟢 Healthy lines → wait for the optimal window:\nFriday–Sunday, Jun 19–21\n\nRisk drops to LOW on Friday. I recommend booking your harvest crew now so you're ready to act at the right moment.";
  }

  if (msg.match(/\b(risk|danger|safe|status|level|alert|warning)\b/)) {
    return "Current farm status: 🔴 HIGH RISK\n\nConditions:\n• Temperature: 32°C → above 29°C limit ⚠\n• Salinity: 38 ppt → above 35 ppt limit ⚠\n• Waves: Moderate (0.4–0.6m) → OK ✓\n\nRisk forecast:\n🟡 MODERATE from Wednesday\n🟢 LOW from Friday";
  }

  if (msg.match(/\b(wave|swell|water|sea|ocean|current)\b/)) {
    return "Current wave conditions: MODERATE\nSwell: 0.4–0.6m\n\nThis is within the acceptable range and not a primary concern right now. Wave damage risk typically increases above 1m swell.\n\nI'll send an alert if conditions worsen.";
  }

  if (msg.match(/\b(recommend|suggest|should i|what do|what to|action|step|do now|advice)\b/)) {
    return "Priority actions for today:\n\n1. 🔍 Inspect all lines at sunrise\n2. ✂️ Remove any infected or bleached sections\n3. 🌊 Move lines to deeper, cooler water if possible\n4. 🌿 Harvest stressed lines within 48 hours\n5. 📅 Book harvest crew for Friday–Sunday";
  }

  if (msg.match(/\b(sms|message|inbox|notify|notification|send|phone|text)\b/)) {
    return "Your SMS inbox has 1 unread HIGH RISK warning from this morning at 6:42 AM.\n\nNext scheduled AI SMS: Tonight at 7:00 PM with an evening conditions update.\n\nGo to the Alerts tab → SMS Inbox to read all messages.";
  }

  if (msg.match(/\b(forecast|predict|tomorrow|next week|next|future|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/)) {
    return "7-Day AI Forecast:\n\n🔴 Mon Jun 15 — HIGH (today)\n🔴 Tue Jun 16 — HIGH\n🟡 Wed Jun 17 — MODERATE\n🟡 Thu Jun 18 — MODERATE\n🟢 Fri Jun 19 — LOW ← harvest window\n🟢 Sat Jun 20 — LOW\n🟢 Sun Jun 21 — LOW\n\nPeak risk passes Wednesday. Plan your harvest for the weekend.";
  }

  if (msg.match(/\b(kappaphycus|cottonii|alvarezii|species|type|variety|seaweed)\b/)) {
    return "Your farm grows Kappaphycus alvarezii (cottonii) — a red algae used for carrageenan production in foods and cosmetics.\n\nIt's highly sensitive to:\n• Temperature > 29°C ← currently exceeded\n• Salinity > 35 ppt ← currently exceeded\n\nBoth thresholds are exceeded at your plot right now.";
  }

  if (msg.match(/\b(zanzibar|paje|plot|location|farm|where|area)\b/)) {
    return "Farm: Plot 4, Paje, Zanzibar 🇹🇿\n\nPaje is one of Tanzania's main seaweed farming areas on the east coast.\n\nThe Kaskazi (northeast monsoon) season, currently active, brings warmer sea temperatures and higher salinity — the primary drivers of today's elevated risk.";
  }

  if (msg.match(/\b(ai|how does|how do you|how do i|help|what can|explain|tell me)\b/)) {
    return "I can help you with:\n\n🌡 Current conditions — temp, salinity, waves\n🔴 Risk status and what it means\n📅 7-day AI risk forecast\n🌿 Ice-Ice disease info and management\n🌾 Harvest timing recommendations\n📱 SMS alerts and what's been sent\n\nJust ask anything about your farm!";
  }

  if (msg.match(/\b(thank|thanks|great|good|perfect|nice|awesome|okay|ok)\b/)) {
    return "You're welcome! Stay vigilant with your farm today — conditions are challenging but manageable with the right actions. I'm here anytime you need guidance. 🌊";
  }

  return "I can help with your farm conditions, Ice-Ice disease, harvest timing, or AI forecasts. Try asking:\n• \"What's the current risk?\"\n• \"When should I harvest?\"\n• \"What is Ice-Ice disease?\"\n• \"Show me the forecast\"";
}

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

const WELCOME: Message = {
  id: "welcome",
  role: "bot",
  text: "Hi! I'm MwaniGuard AI 🌊\n\nI'm monitoring Plot 4 in Paje. Today is HIGH RISK — temperature 32°C, salinity 38 ppt.\n\nHow can I help you?",
  time: "6:40 AM",
};

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setHasUnread(false);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim() || typing) return;
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: text.trim(),
      time: getTime(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(
      () => {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "bot",
            text: getBotResponse(text),
            time: getTime(),
          },
        ]);
        setTyping(false);
      },
      800 + Math.random() * 600,
    );
  };

  if (open) {
    return (
      <div className="absolute inset-0 z-50 flex flex-col bg-foam tide-lines">
        {/* Chat header */}
        <div className="shrink-0 bg-seagrass px-5 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-tide text-seagrass">
                <Sparkles size={18} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-sm font-semibold text-foam">MwaniGuard AI</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-tide animate-pulse-soft" />
                  <span className="font-mono text-[0.58rem] text-foam/50">
                    Online · Farm assistant
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-foam/10 text-foam hover:bg-foam/20 active:bg-foam/30 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Message list */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              {msg.role === "bot" && (
                <div className="flex h-7 w-7 shrink-0 mt-1 items-center justify-center rounded-full bg-seagrass text-tide">
                  <Sparkles size={12} strokeWidth={2.5} />
                </div>
              )}
              <div
                className={`flex flex-col gap-1 max-w-[78%] ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "rounded-tr-sm bg-seagrass text-foam"
                      : "rounded-tl-sm bg-white/90 text-ink border border-seagrass/8"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="font-mono text-[0.56rem] text-ink/35 px-1">
                  {msg.time}
                </span>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div className="flex gap-2.5">
              <div className="flex h-7 w-7 shrink-0 mt-1 items-center justify-center rounded-full bg-seagrass text-tide">
                <Sparkles size={12} strokeWidth={2.5} />
              </div>
              <div className="rounded-2xl rounded-tl-sm bg-white/90 border border-seagrass/8 px-4 py-3.5 flex items-center gap-1.5">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-ink/30 animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <span
                  className="h-1.5 w-1.5 rounded-full bg-ink/30 animate-bounce"
                  style={{ animationDelay: "160ms" }}
                />
                <span
                  className="h-1.5 w-1.5 rounded-full bg-ink/30 animate-bounce"
                  style={{ animationDelay: "320ms" }}
                />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Quick suggestions */}
        {messages.length <= 2 && (
          <div className="shrink-0 px-4 pb-2 flex gap-2 overflow-x-auto">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="shrink-0 rounded-full border border-seagrass/20 bg-white/80 px-3 py-1.5 text-xs font-medium text-seagrass hover:bg-white active:bg-white transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input bar */}
        <div className="shrink-0 px-4 pb-5 pt-2 border-t border-seagrass/8 bg-foam">
          <div className="flex items-center gap-2 rounded-2xl border border-seagrass/15 bg-white/80 px-4 py-2.5">
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask about conditions, harvest, risk…"
              className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink/35 outline-none"
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || typing}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-seagrass text-tide disabled:opacity-30 active:scale-95 transition-all"
            >
              <Send size={14} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => setOpen(true)}
      className="absolute bottom-24 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-seagrass shadow-[0_4px_24px_rgba(11,61,61,0.45)] active:scale-95 transition-transform"
    >
      <MessageCircle size={23} strokeWidth={2} className="text-tide" />
      {hasUnread && (
        <span className="absolute top-1.5 right-1.5 h-3 w-3 rounded-full bg-coral border-2 border-foam" />
      )}
    </button>
  );
}
