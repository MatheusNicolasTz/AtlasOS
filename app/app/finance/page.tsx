"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  FileText,
  Plus,
  TrendingUp,
} from "lucide-react";
import { invoices, revenueData } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TableContainer, THead, TH, TR, TD } from "@/components/ui/Table";
import {
  ChartLegend,
  ChartTooltip,
  axisProps,
  useChartColors,
} from "@/components/ui/charts";
import { type Tone } from "@/components/ui/tones";

const statusConfig: Record<string, { label: string; tone: Tone }> = {
  paid: { label: "Paid", tone: "success" },
  pending: { label: "Pending", tone: "warning" },
  overdue: { label: "Overdue", tone: "danger" },
  draft: { label: "Draft", tone: "neutral" },
};

const FILTERS = ["all", "paid", "pending", "overdue"] as const;

const cashFlowData = revenueData.slice(6).map((d) => ({
  month: d.month,
  inflow: d.revenue,
  outflow: d.expenses,
  net: d.profit,
}));

function CashFlowChart() {
  const colors = useChartColors();
  const legend = [
    { label: "Inflow", color: colors.ink },
    { label: "Outflow", color: colors.graySoft },
    { label: "Net", color: colors.gray },
  ];

  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Cash flow"
        description="Last 6 months"
        action={<ChartLegend items={legend} />}
        className="mb-4"
      />
      <div className="h-60 min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={cashFlowData}
            margin={{ top: 4, right: 4, left: -8, bottom: 0 }}
            barGap={2}
          >
            <CartesianGrid stroke={colors.grid} vertical={false} />
            <XAxis dataKey="month" {...axisProps(colors)} dy={6} />
            <YAxis
              {...axisProps(colors)}
              tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}K`}
              width={52}
            />
            <Tooltip
              content={<ChartTooltip formatter={(v) => formatCurrency(v)} />}
              cursor={{ fill: colors.cursor, opacity: 0.35 }}
            />
            <Bar dataKey="inflow" name="Inflow" fill={colors.ink} radius={[4, 4, 0, 0]} maxBarSize={20} />
            <Bar dataKey="outflow" name="Outflow" fill={colors.graySoft} radius={[4, 4, 0, 0]} maxBarSize={20} />
            <Bar dataKey="net" name="Net" fill={colors.gray} radius={[4, 4, 0, 0]} maxBarSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

function RevenueSplit() {
  const colors = useChartColors();
  const items = [
    { label: "SaaS Subscriptions", pct: 54, value: 319140, color: colors.ink },
    { label: "Professional Services", pct: 28, value: 165480, color: colors.grayLight },
    { label: "Hardware Sales", pct: 11, value: 65010, color: colors.gray },
    { label: "Support & Maintenance", pct: 7, value: 41370, color: colors.graySoft },
  ];

  return (
    <Card className="flex flex-col">
      <CardHeader title="Revenue split" description="This month by stream" className="mb-4" />
      <div className="flex flex-1 flex-col justify-center space-y-5">
        {items.map((item, i) => (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: item.color }}
                />
                <span className="truncate text-sm text-ink-2">{item.label}</span>
              </div>
              <span className="text-sm font-semibold tabular-nums text-ink">
                {item.pct}%
              </span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-surface-3">
              <div
                className="h-full rounded-full transition-all duration-700 ease-swift"
                style={{ width: `${item.pct}%`, background: item.color, transitionDelay: `${i * 80}ms` }}
              />
            </div>
            <p className="mt-1.5 text-xs tabular-nums text-ink-3">
              {formatCurrency(item.value)}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default function FinancePage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");

  const filtered = useMemo(
    () => invoices.filter((inv) => filter === "all" || inv.status === filter),
    [filter]
  );

  const totalRevenue = invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + i.amount, 0);
  const outstanding = invoices
    .filter((i) => i.status === "pending")
    .reduce((s, i) => s + i.amount, 0);
  const overdue = invoices
    .filter((i) => i.status === "overdue")
    .reduce((s, i) => s + i.amount, 0);
  const pendingCount = invoices.filter((i) => i.status === "pending").length;
  const overdueCount = invoices.filter((i) => i.status === "overdue").length;

  return (
    <PageShell>
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Revenue collected"
          value={totalRevenue}
          format={(v) => formatCurrency(v, "USD", true)}
          hint="This month"
          icon={CheckCircle2}
          tone="success"
          delay={0}
        />
        <StatCard
          label="Outstanding"
          value={outstanding}
          format={(v) => formatCurrency(v, "USD", true)}
          hint={`${pendingCount} invoices`}
          icon={DollarSign}
          tone="primary"
          delay={1}
        />
        <StatCard
          label="Overdue"
          value={overdue}
          format={(v) => formatCurrency(v, "USD", true)}
          hint={`${overdueCount} invoices`}
          icon={AlertTriangle}
          tone="danger"
          delay={2}
        />
        <StatCard
          label="Gross margin"
          value="49.6%"
          hint="+2.1pp vs last month"
          icon={TrendingUp}
          tone="primary"
          delay={3}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <CashFlowChart />
        <RevenueSplit />
      </div>

      {/* Invoices */}
      <Card flush>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4 md:px-6">
          <h3 className="text-sm font-semibold text-ink">Invoices</h3>
          <div className="flex flex-wrap items-center gap-3">
            <SegmentedControl options={FILTERS} value={filter} onChange={setFilter} />
            <Button variant="primary" size="sm" icon={Plus}>
              New invoice
            </Button>
          </div>
        </div>

        {filtered.length > 0 ? (
          <TableContainer className="max-h-[560px]">
            <THead>
              <TH>Invoice</TH>
              <TH>Client</TH>
              <TH align="right">Amount</TH>
              <TH>Status</TH>
              <TH>Issued</TH>
              <TH>Due</TH>
              <TH align="right">Items</TH>
            </THead>
            <tbody>
              {filtered.map((inv) => (
                <TR key={inv.id} className="cursor-pointer">
                  <TD>
                    <div className="flex items-center gap-2.5">
                      <FileText className="h-4 w-4 shrink-0 text-ink-3" />
                      <span className="font-mono text-xs font-medium text-ink">
                        {inv.invoiceNumber}
                      </span>
                    </div>
                  </TD>
                  <TD>
                    <div className="flex items-center gap-2.5">
                      <Avatar name={inv.client} initials={inv.avatar} size="sm" />
                      <span className="truncate text-ink-2">{inv.client}</span>
                    </div>
                  </TD>
                  <TD align="right" className="font-semibold tabular-nums text-ink">
                    {formatCurrency(inv.amount)}
                  </TD>
                  <TD>
                    <Badge tone={statusConfig[inv.status].tone}>
                      {statusConfig[inv.status].label}
                    </Badge>
                  </TD>
                  <TD className="text-ink-3">{inv.issueDate}</TD>
                  <TD className="text-ink-3">{inv.dueDate}</TD>
                  <TD align="right" className="tabular-nums text-ink-3">
                    {inv.items}
                  </TD>
                </TR>
              ))}
            </tbody>
          </TableContainer>
        ) : (
          <div className="p-6">
            <EmptyState
              icon={FileText}
              title="No invoices"
              description="No invoices match this filter."
            />
          </div>
        )}
      </Card>
    </PageShell>
  );
}
