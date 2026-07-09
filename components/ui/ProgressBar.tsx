"use client";

import { m } from "framer-motion";
import { cn } from "@/lib/utils";
import { type Tone, toneSolidBg } from "./tones";

interface ProgressBarProps {
  /** 0–100 */
  value: number;
  tone?: Tone;
  className?: string;
  delay?: number;
}

export function ProgressBar({
  value,
  tone = "primary",
  className,
  delay = 0,
}: ProgressBarProps) {
  return (
    <div
      className={cn("h-1.5 overflow-hidden rounded-full bg-surface-3", className)}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <m.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
        className={cn("h-full rounded-full", toneSolidBg[tone])}
      />
    </div>
  );
}
