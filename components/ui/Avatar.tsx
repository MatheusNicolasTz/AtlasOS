import { cn } from "@/lib/utils";

interface AvatarProps {
  name: string;
  /** pre-computed initials; falls back to deriving from name */
  initials?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-xs",
  lg: "h-10 w-10 text-sm",
};

/** Monochrome initials avatar — quiet gray chip, no decorative color. */
export function Avatar({ name, initials, size = "md", className }: AvatarProps) {
  const label =
    initials ??
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);

  return (
    <span
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center rounded-full border border-border bg-surface-2 font-semibold text-ink-2",
        sizeClasses[size],
        className
      )}
      title={name}
    >
      {label}
    </span>
  );
}
