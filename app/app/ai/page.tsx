"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bot,
  DollarSign,
  Package2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card } from "@/components/ui/Card";
import { type Tone, toneSoftBg, toneText } from "@/components/ui/tones";

const QUICK_PROMPTS = [
  { label: "What happened this week?", prompt: "What happened this week?" },
  { label: "Why are sales up?", prompt: "Why are sales trending up?" },
  { label: "What should I reorder?", prompt: "What should I reorder?" },
  { label: "Financial overview", prompt: "Give me a financial summary." },
];

const AI_RESPONSES: Record<string, string> = {
  default:
    "I'm monitoring revenue, inventory, and customer health in real time. The most urgent signal right now is the low-stock hardware items that could impact fulfillment.",
  "what happened this week?":
    "This week, AtlasOS processed 2,847 orders with $591K in revenue and three major deal milestones. Inventory attention is still focused on two critical low-stock items.",
  "why are sales trending up?":
    "Revenue is accelerating because enterprise pipeline expansion, a strong APAC region, and new contracts increased average deal size. The newest momentum is concentrated in enterprise accounts.",
  "what should i reorder?":
    "Priority reorders: ErgoSeries Keyboard Pro, SecureKey HSM Module, and NovaMesh WiFi Router. These items combine low stock with sustained demand, so they are the most efficient buys.",
  "give me a financial summary.":
    "July is tracking at $591K revenue with $293K net cash flow and a 49.6% gross margin. Receivables remain healthy, but the Meridian invoice is seven days overdue and worth $84K.",
};

const pulseItems: { label: string; value: string; icon: React.ElementType; tone: Tone }[] = [
  { label: "Revenue pulse", value: "$591K", icon: TrendingUp, tone: "primary" },
  { label: "Inventory health", value: "94%", icon: Package2, tone: "success" },
  { label: "Cash flow", value: "$293K", icon: DollarSign, tone: "primary" },
];

export default function AIPage() {
  const [selectedPrompt, setSelectedPrompt] = useState(QUICK_PROMPTS[0].prompt);
  const insight = AI_RESPONSES[selectedPrompt.toLowerCase()] ?? AI_RESPONSES.default;

  return (
    <PageShell>
      {/* Hero */}
      <Card className="relative overflow-hidden p-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(circle at top left, rgb(var(--primary) / 0.12), transparent 40%)",
          }}
        />
        <div className="relative flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <Bot className="h-3.5 w-3.5" />
              Atlas AI Command Center
            </span>
            <h1 className="text-2xl font-semibold tracking-tight text-ink">
              Ask the operating system for a clear next move.
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-3">
              Atlas AI combines your financial, CRM, inventory, and operational
              data into precise recommendations that feel native to the product
              experience.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-surface-2 p-4">
            <p className="text-xs font-medium text-ink-3">Live context</p>
            <p className="mt-1 text-sm font-semibold text-ink">
              12 active deals · 3 stock alerts · 2 overdue invoices
            </p>
          </div>
        </div>

        <div className="relative mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {pulseItems.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-border bg-surface-2 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-medium text-ink-3">{item.label}</p>
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-md",
                    toneSoftBg[item.tone],
                    toneText[item.tone]
                  )}
                >
                  <item.icon className="h-3.5 w-3.5" />
                </span>
              </div>
              <p className="text-lg font-semibold tabular-nums text-ink">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Prompts + response */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Card>
          <h3 className="mb-4 text-sm font-semibold text-ink">
            Suggested prompts
          </h3>
          <div className="space-y-2">
            {QUICK_PROMPTS.map((prompt) => {
              const selected = selectedPrompt === prompt.prompt;
              return (
                <button
                  key={prompt.label}
                  onClick={() => setSelectedPrompt(prompt.prompt)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-150",
                    selected
                      ? "border-primary/40 bg-primary/5 text-ink"
                      : "border-border bg-surface-2 text-ink-2 hover:border-border-strong hover:text-ink"
                  )}
                >
                  <span className="text-sm font-medium">{prompt.label}</span>
                  <ArrowRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform",
                      selected ? "translate-x-0.5 text-primary" : "text-ink-3"
                    )}
                  />
                </button>
              );
            })}
          </div>
        </Card>

        <Card>
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-ink">Atlas AI response</h3>
              <p className="text-xs text-ink-3">
                Generated from your current workspace context
              </p>
            </div>
          </div>
          <div
            key={selectedPrompt}
            className="animate-fade-up rounded-lg border border-border bg-surface-2 p-5 text-sm leading-7 text-ink-2"
          >
            {insight}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
