"use client";

import { cn } from "@/lib/utils";

interface SegmentedControlProps<T extends string> {
  options: readonly T[] | { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/** Linear-style segmented filter. Selected segment gets a raised chip. */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<T>) {
  const items = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option
  );

  return (
    <div
      className={cn(
        "inline-flex items-center gap-0.5 rounded-md border border-border bg-surface-2 p-0.5",
        className
      )}
      role="tablist"
    >
      {items.map((item) => {
        const selected = item.value === value;
        return (
          <button
            key={item.value}
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.value)}
            className={cn(
              "whitespace-nowrap rounded-[6px] px-3 py-1.5 text-xs font-medium capitalize transition-all duration-150",
              selected
                ? "bg-surface text-ink ring-1 ring-border"
                : "text-ink-3 hover:text-ink"
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
