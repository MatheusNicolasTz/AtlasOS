"use client";

import { useTheme } from "@/components/theme/ThemeProvider";

/**
 * Monochrome chart palette. Series are separated by lightness (not hue),
 * which is colorblind-safe by construction; every multi-series chart also
 * ships a legend and direct value labels. Order alternates light/dark so
 * adjacent marks (pie slices, grouped bars) stay distinct.
 */
const LIGHT = {
  ink: "#18181B",
  gray: "#6E7178",
  grayLight: "#A6A9B0",
  graySoft: "#D6D8DC",
  series: ["#18181B", "#A6A9B0", "#52545B", "#D6D8DC", "#7E8188"],
  positive: "#16A34A",
  negative: "#DC2626",
  neutral: "#C9CCD3",
  grid: "rgba(16, 24, 40, 0.07)",
  tick: "#8A8D97",
  cursor: "rgba(16, 24, 40, 0.1)",
  surface: "#FFFFFF",
};

const DARK = {
  ink: "#FAFAFA",
  gray: "#9CA0A8",
  grayLight: "#6A6E76",
  graySoft: "#43464E",
  series: ["#FAFAFA", "#6A6E76", "#C0C3C9", "#4A4D55", "#8E9199"],
  positive: "#22C55E",
  negative: "#EF4444",
  neutral: "#4B4F58",
  grid: "rgba(255, 255, 255, 0.06)",
  tick: "#71717A",
  cursor: "rgba(255, 255, 255, 0.12)",
  surface: "#0F1115",
};

export type ChartColors = typeof LIGHT;

/** Theme-aware chart colors. Recharts needs concrete values, not CSS vars. */
export function useChartColors(): ChartColors {
  const { resolvedTheme } = useTheme();
  return resolvedTheme === "dark" ? DARK : LIGHT;
}

export const axisProps = (colors: ChartColors) => ({
  axisLine: false as const,
  tickLine: false as const,
  tick: { fill: colors.tick, fontSize: 12 },
});

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
  formatter?: (value: number) => string;
}

/** Shared tooltip — token classes make it theme-aware automatically. */
export function ChartTooltip({
  active,
  payload,
  label,
  formatter,
}: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="min-w-36 rounded-lg border border-border-strong bg-surface px-3 py-2.5">
      {label && (
        <p className="mb-2 text-xs font-medium text-ink-3">{label}</p>
      )}
      <div className="space-y-1.5">
        {payload.map((entry, i) => (
          <div key={i} className="flex items-center gap-2 text-xs">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ background: entry.color }}
            />
            <span className="capitalize text-ink-2">{entry.name}</span>
            <span className="ml-auto pl-4 font-semibold tabular-nums text-ink">
              {typeof entry.value === "number" && formatter
                ? formatter(entry.value)
                : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Inline legend row (charts with >= 2 series always render one). */
export function ChartLegend({
  items,
}: {
  items: { label: string; color: string }[];
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-1.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: item.color }}
          />
          <span className="text-xs text-ink-3">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
