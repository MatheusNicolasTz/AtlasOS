"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary hover:bg-primary-hover active:scale-[0.98]",
  secondary:
    "border border-border bg-surface text-ink-2 hover:border-border-strong hover:bg-surface-2 hover:text-ink active:scale-[0.98]",
  ghost:
    "text-ink-3 hover:bg-surface-2 hover:text-ink active:scale-[0.98]",
  danger:
    "bg-danger text-white hover:bg-danger/90 active:scale-[0.98]",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-8 gap-1.5 rounded-md px-3 text-xs font-medium",
  md: "h-9 gap-2 rounded-md px-4 text-sm font-medium",
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: React.ElementType;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = "secondary", size = "md", icon: Icon, className, children, ...props },
    ref
  ) {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex select-none items-center justify-center whitespace-nowrap transition-all duration-150",
          "disabled:pointer-events-none disabled:opacity-50",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {Icon && <Icon className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} />}
        {children}
      </button>
    );
  }
);

/** Square icon-only button for toolbars. */
export const IconButton = forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { icon: React.ElementType }
>(function IconButton({ icon: Icon, className, ...props }, ref) {
  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-3 transition-colors duration-150",
        "hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
});
