"use client";

import { useState } from "react";
import {
  BellRing,
  Monitor,
  Moon,
  PlugZap,
  Settings2,
  ShieldCheck,
  Sparkles,
  Sun,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTheme, type ThemeMode } from "@/components/theme/ThemeProvider";
import { PageShell } from "@/components/ui/PageShell";
import { Card, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200",
        checked ? "bg-primary" : "bg-surface-3"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-5 w-5 rounded-full bg-surface ring-1 ring-border transition-transform duration-200 ease-swift",
          checked ? "translate-x-[18px]" : "translate-x-0.5"
        )}
      />
    </button>
  );
}

const THEME_OPTIONS: { value: ThemeMode; label: string; icon: React.ElementType }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

function AppearanceCard() {
  const { mode, setMode } = useTheme();

  return (
    <Card>
      <CardHeader
        title="Appearance"
        description="Theme preference is remembered on this device."
      />
      <div className="grid grid-cols-3 gap-3">
        {THEME_OPTIONS.map((option) => {
          const selected = mode === option.value;
          return (
            <button
              key={option.value}
              onClick={() => setMode(option.value)}
              aria-pressed={selected}
              className={cn(
                "flex flex-col items-center gap-2 rounded-lg border p-4 transition-all duration-150",
                selected
                  ? "border-primary/50 bg-primary/5 text-primary ring-2 ring-primary/15"
                  : "border-border bg-surface text-ink-2 hover:border-border-strong hover:bg-surface-2"
              )}
            >
              <option.icon className="h-5 w-5" />
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}

export default function SettingsPage() {
  const [toggles, setToggles] = useState({
    autoSync: true,
    aiInsights: true,
    emailDigest: false,
    twoFactor: true,
  });

  const toggle = (key: keyof typeof toggles) =>
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

  const workspaceItems = [
    { title: "Automatic data sync", description: "Keep live metrics refreshed across every workspace module.", key: "autoSync" as const, icon: PlugZap },
    { title: "Atlas AI insights", description: "Surface proactive suggestions and anomaly detection automatically.", key: "aiInsights" as const, icon: Sparkles },
    { title: "Weekly digest", description: "Send a compact executive summary to your inbox every Monday.", key: "emailDigest" as const, icon: BellRing },
    { title: "Two-factor authentication", description: "Require MFA for account access and sensitive workflows.", key: "twoFactor" as const, icon: ShieldCheck },
  ];

  return (
    <PageShell className="max-w-5xl">
      <AppearanceCard />

      <Card>
        <CardHeader
          title="Workspace configuration"
          description="Tune AtlasOS for your team's operating rhythm."
          action={
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-surface-3 text-ink">
              <Settings2 className="h-4 w-4" />
            </span>
          }
        />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {workspaceItems.map((item) => (
            <div
              key={item.title}
              className="flex items-start justify-between gap-4 rounded-lg border border-border bg-surface-2 p-4"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-ink-3">
                  <item.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-3">
                    {item.description}
                  </p>
                </div>
              </div>
              <Toggle
                checked={toggles[item.key]}
                onChange={() => toggle(item.key)}
                label={item.title}
              />
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Connected systems" description="Integrations powering your workspace." />
          <div className="space-y-3">
            {[
              { name: "Stripe", status: "Connected", detail: "Payments & billing" },
              { name: "Slack", status: "Connected", detail: "Team alerts" },
              { name: "Salesforce", status: "Pending", detail: "CRM sync" },
            ].map((integration) => (
              <div
                key={integration.name}
                className="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-ink">{integration.name}</p>
                  <p className="mt-0.5 text-xs text-ink-3">{integration.detail}</p>
                </div>
                <Badge tone={integration.status === "Connected" ? "success" : "warning"} dot>
                  {integration.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Security posture" description="Current safeguards for this workspace." />
          <div className="space-y-3">
            {[
              { label: "Audit logs", value: "Enabled" },
              { label: "Role-based access", value: "Managed" },
              { label: "Backup cadence", value: "Every 6 hours" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between rounded-lg border border-border bg-surface-2 px-4 py-3"
              >
                <span className="text-sm text-ink-2">{item.label}</span>
                <span className="text-sm font-semibold text-ink">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
