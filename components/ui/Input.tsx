"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  containerClassName?: string;
}

export function SearchInput({
  containerClassName,
  className,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn("relative", containerClassName)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
      <input
        type="search"
        className={cn(
          "h-9 w-full rounded-md border border-border bg-surface pl-9 pr-3 text-sm text-ink",
          "placeholder:text-ink-3 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20",
          "transition-colors duration-150",
          className
        )}
        {...props}
      />
    </div>
  );
}
