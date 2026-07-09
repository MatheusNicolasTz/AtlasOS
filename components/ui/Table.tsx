"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";

/** Scroll container that keeps the header sticky and lets wide tables scroll. */
export function TableContainer({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("overflow-auto", className)}>
      <table className="w-full border-collapse text-sm">{children}</table>
    </div>
  );
}

export function THead({ children }: { children: React.ReactNode }) {
  return (
    <thead className="sticky top-0 z-10 bg-surface-2 shadow-[inset_0_-1px_0_rgb(var(--border))]">
      <tr>{children}</tr>
    </thead>
  );
}

export type SortDirection = "asc" | "desc";

interface THProps {
  children: React.ReactNode;
  align?: "left" | "right";
  /** provide to make the column sortable */
  sortKey?: string;
  activeSortKey?: string | null;
  direction?: SortDirection;
  onSort?: (key: string) => void;
  className?: string;
}

export function TH({
  children,
  align = "left",
  sortKey,
  activeSortKey,
  direction,
  onSort,
  className,
}: THProps) {
  const sortable = Boolean(sortKey && onSort);
  const active = sortable && sortKey === activeSortKey;
  const Icon = active ? (direction === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;

  return (
    <th
      onClick={sortable ? () => onSort!(sortKey!) : undefined}
      aria-sort={active ? (direction === "asc" ? "ascending" : "descending") : undefined}
      className={cn(
        "whitespace-nowrap px-4 py-3 text-xs font-medium text-ink-3 first:pl-6 last:pr-6",
        align === "right" ? "text-right" : "text-left",
        sortable && "cursor-pointer select-none transition-colors hover:text-ink",
        active && "text-ink",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-1",
          align === "right" && "flex-row-reverse"
        )}
      >
        {children}
        {sortable && <Icon className="h-3 w-3" />}
      </span>
    </th>
  );
}

export function TR({
  className,
  ...props
}: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      className={cn(
        "border-b border-border transition-colors last:border-0 hover:bg-surface-2",
        className
      )}
      {...props}
    />
  );
}

export function TD({
  align = "left",
  className,
  ...props
}: React.TdHTMLAttributes<HTMLTableCellElement> & { align?: "left" | "right" }) {
  return (
    <td
      className={cn(
        "px-4 py-3.5 first:pl-6 last:pr-6",
        align === "right" && "text-right",
        className
      )}
      {...props}
    />
  );
}

/** Simple pagination footer. */
export function TablePagination({
  page,
  pageCount,
  onPage,
  totalLabel,
}: {
  page: number;
  pageCount: number;
  onPage: (page: number) => void;
  totalLabel: string;
}) {
  if (pageCount <= 1) {
    return (
      <div className="flex items-center border-t border-border px-6 py-3">
        <p className="text-xs text-ink-3">{totalLabel}</p>
      </div>
    );
  }
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-3">
      <p className="text-xs text-ink-3">{totalLabel}</p>
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPage(page - 1)}
          disabled={page === 0}
          className="rounded-md px-2.5 py-1.5 text-xs font-medium text-ink-2 transition-colors hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-40"
        >
          Previous
        </button>
        {Array.from({ length: pageCount }).map((_, i) => (
          <button
            key={i}
            onClick={() => onPage(i)}
            aria-current={i === page ? "page" : undefined}
            className={cn(
              "h-7 w-7 rounded-md text-xs font-medium transition-colors",
              i === page
                ? "bg-primary/10 text-primary"
                : "text-ink-3 hover:bg-surface-2 hover:text-ink"
            )}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => onPage(page + 1)}
          disabled={page >= pageCount - 1}
          className="rounded-md px-2.5 py-1.5 text-xs font-medium text-ink-2 transition-colors hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
