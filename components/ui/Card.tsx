import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** lift + deepen shadow on hover (for clickable cards) */
  interactive?: boolean;
  /** remove default padding (tables, lists that bleed to the edge) */
  flush?: boolean;
}

export function Card({
  interactive = false,
  flush = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface",
        !flush && "p-6",
        interactive &&
          "cursor-pointer transition-all duration-200 ease-swift hover:-translate-y-0.5 hover:border-border-strong",
        className
      )}
      {...props}
    />
  );
}

interface CardHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function CardHeader({
  title,
  description,
  action,
  className,
}: CardHeaderProps) {
  return (
    <div className={cn("mb-6 flex items-start justify-between gap-4", className)}>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-ink">{title}</h3>
        {description && (
          <p className="mt-1 text-sm text-ink-3">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
