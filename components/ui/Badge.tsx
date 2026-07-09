import { cn } from "@/lib/utils";
import { type Tone, toneSoftBg, toneText } from "./tones";

interface BadgeProps {
  tone?: Tone;
  /** show a small status dot before the label */
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}

/** Status/label chip. Text stays >= 12px for legibility. */
export function Badge({ tone = "neutral", dot = false, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium",
        toneSoftBg[tone],
        toneText[tone],
        className
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
