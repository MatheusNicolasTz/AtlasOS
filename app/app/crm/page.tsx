"use client";

import { memo, useMemo, useState } from "react";
import { DollarSign, MoreHorizontal, Plus, Target, TrendingUp } from "lucide-react";
import { crmDeals, type Deal, type DealStatus } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { type Tone, toneSolidBg } from "@/components/ui/tones";

const STAGES: { key: DealStatus; label: string; tone: Tone }[] = [
  { key: "lead", label: "Lead", tone: "neutral" },
  { key: "qualified", label: "Qualified", tone: "warning" },
  { key: "proposal", label: "Proposal", tone: "primary" },
  { key: "negotiation", label: "Negotiation", tone: "primary" },
  { key: "won", label: "Won", tone: "success" },
];

const DealCard = memo(function DealCard({ deal }: { deal: Deal }) {
  return (
    <Card interactive className="group p-4">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold leading-snug text-ink">
            {deal.title}
          </p>
          <p className="mt-0.5 truncate text-xs text-ink-3">{deal.company}</p>
        </div>
        <button
          aria-label="Deal actions"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded text-ink-3 opacity-0 transition-all hover:bg-surface-2 hover:text-ink group-hover:opacity-100"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <span className="text-base font-semibold tabular-nums text-ink">
          {formatCurrency(deal.value)}
        </span>
        <Avatar name={deal.company} initials={deal.avatar} size="sm" />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink-3">Close probability</span>
          <span className="font-medium tabular-nums text-ink-2">
            {deal.probability}%
          </span>
        </div>
        <ProgressBar value={deal.probability} className="h-1" />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-ink-3">
        <span>Close {deal.closeDate}</span>
        <span>{deal.updatedAt}</span>
      </div>

      {deal.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {deal.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded bg-surface-3 px-1.5 py-0.5 text-xs font-medium text-ink-2"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Card>
  );
});

export default function CRMPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return crmDeals.filter(
      (d) =>
        d.title.toLowerCase().includes(q) || d.company.toLowerCase().includes(q)
    );
  }, [search]);

  const totalPipelineValue = crmDeals.reduce((s, d) => s + d.value, 0);
  const weightedValue = crmDeals.reduce(
    (s, d) => s + (d.value * d.probability) / 100,
    0
  );
  const wonDeals = crmDeals.filter((d) => d.stage === "won");
  const activeDeals = crmDeals.filter(
    (d) => d.stage !== "won" && d.stage !== "lost"
  ).length;

  return (
    <PageShell>
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search deals…"
          containerClassName="w-full sm:w-64"
        />
        <Button variant="primary" icon={Plus}>
          Add deal
        </Button>
      </div>

      {/* Pipeline stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total pipeline"
          value={totalPipelineValue}
          format={(v) => formatCurrency(v)}
          hint={`${activeDeals} active deals`}
          icon={DollarSign}
          tone="primary"
          delay={0}
        />
        <StatCard
          label="Weighted value"
          value={weightedValue}
          format={(v) => formatCurrency(v)}
          hint="Probability-adjusted"
          icon={TrendingUp}
          tone="primary"
          delay={1}
        />
        <StatCard
          label="Won this month"
          value={wonDeals.reduce((s, d) => s + d.value, 0)}
          format={(v) => formatCurrency(v)}
          hint={`${wonDeals.length} deals closed`}
          icon={Target}
          tone="success"
          delay={2}
        />
      </div>

      {/* Kanban board */}
      <div className="-mx-4 overflow-x-auto px-4 pb-2 md:-mx-6 md:px-6 lg:-mx-8 lg:px-8">
        <div className="grid min-w-[1080px] grid-cols-5 gap-4">
          {STAGES.map((stage) => {
            const stageDeals = filtered.filter((d) => d.stage === stage.key);
            const stageValue = stageDeals.reduce((s, d) => s + d.value, 0);

            return (
              <div key={stage.key} className="min-w-0">
                {/* Column header */}
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        toneSolidBg[stage.tone]
                      )}
                    />
                    <span className="text-sm font-semibold text-ink">
                      {stage.label}
                    </span>
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-surface-3 px-1.5 text-xs font-medium text-ink-3">
                      {stageDeals.length}
                    </span>
                  </div>
                  <span className="text-xs tabular-nums text-ink-3">
                    {formatCurrency(stageValue, "USD", true)}
                  </span>
                </div>

                {/* Cards */}
                <div className="space-y-3">
                  {stageDeals.map((deal) => (
                    <DealCard key={deal.id} deal={deal} />
                  ))}
                  {stageDeals.length === 0 && (
                    <div className="rounded-lg border border-dashed border-border-strong p-6 text-center">
                      <p className="text-xs text-ink-3">No deals</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}
