"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Globe } from "lucide-react";
import {
  analyticsFunnelData,
  analyticsRegionData,
  analyticsTrafficSources,
  revenueData,
} from "@/lib/mock-data";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import {
  ChartTooltip,
  axisProps,
  useChartColors,
} from "@/components/ui/charts";

function RevenueTrend() {
  const colors = useChartColors();
  return (
    <Card className="flex flex-col">
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-ink">Revenue trend</h3>
        <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-ink">
          $4.85M{" "}
          <span className="text-sm font-medium text-success">+23.4%</span>
        </p>
      </div>
      <div className="h-56 min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={revenueData}
            margin={{ top: 4, right: 4, left: -8, bottom: 0 }}
          >
            <defs>
              <linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.ink} stopOpacity={0.18} />
                <stop offset="95%" stopColor={colors.ink} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={colors.grid} vertical={false} />
            <XAxis dataKey="month" {...axisProps(colors)} dy={6} />
            <YAxis
              {...axisProps(colors)}
              tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}K`}
              width={52}
            />
            <Tooltip
              content={<ChartTooltip formatter={(v) => formatCurrency(v)} />}
              cursor={{ stroke: colors.cursor, strokeWidth: 1 }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke={colors.ink}
              strokeWidth={2}
              fill="url(#analyticsGrad)"
              dot={false}
              activeDot={{ r: 4, fill: colors.ink, stroke: colors.surface, strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

function TrafficSources() {
  const colors = useChartColors();
  const total = analyticsTrafficSources.reduce((s, t) => s + t.sessions, 0);

  return (
    <Card className="flex flex-col">
      <CardHeader title="Traffic sources" description="Sessions this month" className="mb-2" />
      <div className="flex justify-center py-2">
        <div className="relative">
          <PieChart width={160} height={160}>
            <Pie
              data={analyticsTrafficSources}
              dataKey="sessions"
              nameKey="source"
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={72}
              strokeWidth={2}
              stroke={colors.surface}
              paddingAngle={1}
            >
              {analyticsTrafficSources.map((_, index) => (
                <Cell key={index} fill={colors.series[index % colors.series.length]} />
              ))}
            </Pie>
            <Tooltip
              content={
                <ChartTooltip formatter={(v) => `${(v / 1000).toFixed(1)}K`} />
              }
            />
          </PieChart>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-lg font-semibold tabular-nums text-ink">
              {(total / 1000).toFixed(1)}K
            </p>
            <p className="text-xs text-ink-3">sessions</p>
          </div>
        </div>
      </div>
      <div className="mt-2 space-y-3">
        {analyticsTrafficSources.map((src, i) => (
          <div key={src.source} className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ background: colors.series[i % colors.series.length] }}
              />
              <span className="truncate text-sm text-ink-2">{src.source}</span>
            </div>
            <span className="text-sm font-semibold tabular-nums text-ink">
              {(src.sessions / 1000).toFixed(1)}K
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ConversionFunnel() {
  const colors = useChartColors();
  return (
    <Card>
      <CardHeader title="Conversion funnel" description="Visitor to customer, last 30 days" />
      <div className="space-y-4">
        {analyticsFunnelData.map((stage, i) => {
          const pct = (stage.value / analyticsFunnelData[0].value) * 100;
          return (
            <div key={stage.stage}>
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <span className="text-sm text-ink-2">{stage.stage}</span>
                <span className="text-sm tabular-nums text-ink-3">
                  {pct.toFixed(1)}% ·{" "}
                  <span className="font-semibold text-ink">
                    {formatNumber(stage.value, true)}
                  </span>
                </span>
              </div>
              <div className="h-6 overflow-hidden rounded-md bg-surface-2">
                <div
                  className="h-full rounded-md transition-all duration-700 ease-swift"
                  style={{
                    width: `${pct}%`,
                    background: colors.ink,
                    opacity: 0.35 + (i / (analyticsFunnelData.length - 1)) * 0.65,
                    transitionDelay: `${i * 70}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function RegionalPerformance() {
  const maxRevenue = Math.max(...analyticsRegionData.map((r) => r.revenue));
  return (
    <Card>
      <CardHeader title="Regional performance" description="Revenue by region, this quarter" />
      <div className="space-y-5">
        {analyticsRegionData.map((region, i) => (
          <div key={region.region} className="flex items-center gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-surface-2 text-ink-3">
              <Globe className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex items-center justify-between gap-3">
                <span className="truncate text-sm font-medium text-ink">
                  {region.region}
                </span>
                <span className="text-sm font-semibold tabular-nums text-ink">
                  {formatCurrency(region.revenue, "USD", true)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ProgressBar
                  value={(region.revenue / maxRevenue) * 100}
                  className="h-1.5 flex-1"
                  delay={i * 0.06}
                />
                <span className="shrink-0 text-xs font-semibold text-success">
                  +{region.growth}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function AnalyticsPage() {
  return (
    <PageShell>
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Monthly visitors" value="48.2K" delta={18.4} hint="vs last month" tone="primary" delay={0} />
        <StatCard label="Conversion rate" value="3.77%" hint="+0.4pp vs last month" tone="primary" delay={1} />
        <StatCard label="Avg session" value="4m 28s" hint="+12s vs last month" tone="primary" delay={2} />
        <StatCard label="Churn rate" value="1.2%" hint="−0.3pp — improving" tone="success" delay={3} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <RevenueTrend />
        <TrafficSources />
      </div>

      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <ConversionFunnel />
        <RegionalPerformance />
      </div>
    </PageShell>
  );
}
