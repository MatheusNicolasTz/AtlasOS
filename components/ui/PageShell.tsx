import { cn } from "@/lib/utils";

/** Consistent page container: 8px-grid padding, capped line length, vertical rhythm. */
export function PageShell({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1440px] space-y-6 p-4 md:p-6 lg:p-8",
        className
      )}
      {...props}
    />
  );
}
