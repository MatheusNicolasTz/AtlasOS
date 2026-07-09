"use client";

import { memo, useEffect, useRef, useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "./Card";
import { type Tone, toneSoftBg, toneText } from "./tones";

/** rAF count-up that respects prefers-reduced-motion. */
function useAnimatedNumber(target: number, duration = 900, delay = 0) {
  const [current, setCurrent] = useState(0);
  const frame = useRef<number>(0);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCurrent(target);
      return;
    }
    let start: number | null = null;
    const timer = window.setTimeout(() => {
      const step = (timestamp: number) => {
        if (start === null) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCurrent(target * eased);
        if (progress < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame.current);
    };
  }, [target, duration, delay]);

  return current;
}

function Sparkline({ data, tone }: { data: number[]; tone: Tone }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 72;
  const h = 28;
  const points = data
    .map((value, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - 3 - ((value - min) / range) * (h - 6);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      width={w}
      height={h}
      className={cn("overflow-visible", toneText[tone])}
      aria-hidden
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
    </svg>
  );
}

export interface StatCardProps {
  label: string;
  value: number | string;
  format?: (value: number) => string;
  delta?: number;
  hint?: string;
  icon?: React.ElementType;
  tone?: Tone;
  sparkline?: number[];
  delay?: number;
  className?: string;
}

export const StatCard = memo(function StatCard({
  label,
  value,
  format,
  delta,
  hint,
  icon: Icon,
  tone = "primary",
  sparkline,
  delay = 0,
  className,
}: StatCardProps) {
  const isNumeric = typeof value === "number";
  const animated = useAnimatedNumber(isNumeric ? value : 0, 900, delay * 60);
  const display = isNumeric
    ? format
      ? format(animated)
      : Math.round(animated).toLocaleString()
    : value;
  const positive = (delta ?? 0) >= 0;

  return (
    <Card
      className={cn(
        "group flex flex-col gap-4 transition-all duration-200 ease-swift hover:-translate-y-0.5 hover:border-border-strong",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="truncate text-sm font-medium text-ink-2">{label}</p>
        {Icon && (
          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
              toneSoftBg[tone],
              toneText[tone]
            )}
          >
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>

      <p className="text-2xl font-semibold tabular-nums tracking-tight text-ink">
        {display}
      </p>

      <div className="flex min-h-7 items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {delta !== undefined && (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                positive
                  ? "bg-success/10 text-success"
                  : "bg-danger/10 text-danger"
              )}
            >
              {positive ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {positive ? "+" : ""}
              {delta.toFixed(1)}%
            </span>
          )}
          {hint && <span className="text-xs text-ink-3">{hint}</span>}
        </div>
        {sparkline && <Sparkline data={sparkline} tone={tone} />}
      </div>
    </Card>
  );
});
