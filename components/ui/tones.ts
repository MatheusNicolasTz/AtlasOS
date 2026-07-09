/** Shared semantic tones. Monochrome accent — color is reserved for status.
 *  Class strings are literal so Tailwind can see them. */
export type Tone = "primary" | "success" | "warning" | "danger" | "neutral";

export const toneText: Record<Tone, string> = {
  primary: "text-ink",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  neutral: "text-ink-2",
};

export const toneSoftBg: Record<Tone, string> = {
  primary: "bg-surface-3",
  success: "bg-success/10",
  warning: "bg-warning/10",
  danger: "bg-danger/10",
  neutral: "bg-surface-3",
};

export const toneSolidBg: Record<Tone, string> = {
  primary: "bg-ink",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  neutral: "bg-ink-3",
};
