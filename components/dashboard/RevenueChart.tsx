"use client";

import { memo, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { revenueData } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import {
  ChartLegend,
  ChartTooltip,
  axisProps,
  useChartColors,
} from "@/components/ui/charts";

const PERIODS = ["6M", "12M"] as const;
type Period = (typeof PERIODS)[number];

export const RevenueChart = memo(function RevenueChart() {
  const [period, setPeriod] = useState<Period>("12M");
  const colors = useChartColors();
  const data = useMemo(
    () => (period === "6M" ? revenueData.slice(6) : revenueData),
    [period]
  );

  const legend = [
    { label: "Revenue", color: colors.ink },
    { label: "Profit", color: colors.gray },
    { label: "Expenses", color: colors.neutral },
  ];

  return (
    <Card className="flex flex-col">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-ink">Revenue overview</h3>
          <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-ink">
            $4.85M
          </p>
          <p className="mt-1 text-sm text-ink-3">
            <span className="font-medium text-success">+23.4%</span> vs previous
            period
          </p>
        </div>
        <SegmentedControl options={PERIODS} value={period} onChange={setPeriod} />
      </div>

      <div className="mb-4">
        <ChartLegend items={legend} />
      </div>

      <div className="h-64 min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 4, right: 4, left: -8, bottom: 0 }}>
            <defs>
              <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.ink} stopOpacity={0.18} />
                <stop offset="95%" stopColor={colors.ink} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.gray} stopOpacity={0.14} />
                <stop offset="95%" stopColor={colors.gray} stopOpacity={0} />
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
              dataKey="expenses"
              name="Expenses"
              stroke={colors.neutral}
              strokeWidth={1.5}
              fill="none"
              dot={false}
              activeDot={{ r: 4, fill: colors.neutral, stroke: colors.surface, strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke={colors.ink}
              strokeWidth={2}
              fill="url(#gradRevenue)"
              dot={false}
              activeDot={{ r: 4, fill: colors.ink, stroke: colors.surface, strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="profit"
              name="Profit"
              stroke={colors.gray}
              strokeWidth={2}
              fill="url(#gradProfit)"
              dot={false}
              activeDot={{ r: 4, fill: colors.gray, stroke: colors.surface, strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
});

export default RevenueChart;
