"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  Inbox,
  Sparkles,
} from "lucide-react";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { EmptyState } from "@/components/ui/EmptyState";
import { type Tone, toneSoftBg, toneText } from "@/components/ui/tones";

const typeTone: Record<string, Tone> = {
  alert: "danger",
  warning: "warning",
  success: "success",
  info: "primary",
};

const FILTERS = ["all", "unread", "alerts"] as const;

export default function NotificationsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");

  const visible = useMemo(
    () =>
      notifications.filter((n) => {
        if (filter === "unread") return !n.read;
        if (filter === "alerts") return n.type === "alert" || n.type === "warning";
        return true;
      }),
    [filter]
  );

  const unreadCount = notifications.filter((n) => !n.read).length;
  const criticalCount = notifications.filter(
    (n) => n.type === "alert" || n.type === "warning"
  ).length;
  const resolvedCount = notifications.filter((n) => n.read).length;

  return (
    <PageShell>
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Unread" value={unreadCount} hint="Need your attention" icon={Bell} tone="primary" delay={0} />
        <StatCard label="Critical alerts" value={criticalCount} hint="Priority events" icon={AlertTriangle} tone="danger" delay={1} />
        <StatCard label="Resolved" value={resolvedCount} hint="Already reviewed" icon={CheckCircle2} tone="success" delay={2} />
      </div>

      {/* Stream */}
      <Card flush>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4 md:px-6">
          <div>
            <h3 className="text-sm font-semibold text-ink">Activity stream</h3>
            <p className="mt-0.5 text-sm text-ink-3">
              Your team status and important events
            </p>
          </div>
          <SegmentedControl options={FILTERS} value={filter} onChange={setFilter} />
        </div>

        {visible.length > 0 ? (
          <div className="divide-y divide-border">
            {visible.map((notification) => {
              const tone = typeTone[notification.type];
              return (
                <div
                  key={notification.id}
                  className={cn(
                    "flex items-start gap-4 px-4 py-4 transition-colors hover:bg-surface-2 md:px-6",
                    !notification.read && "bg-primary/[0.04]"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                      toneSoftBg[tone],
                      toneText[tone]
                    )}
                  >
                    {notification.type === "alert" ||
                    notification.type === "warning" ? (
                      <AlertTriangle className="h-4 w-4" />
                    ) : notification.type === "success" ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm font-medium text-ink">
                        {notification.title}
                      </p>
                      <div className="flex shrink-0 items-center gap-2">
                        {!notification.read && <Badge tone="primary">New</Badge>}
                        <span className="whitespace-nowrap text-xs text-ink-3">
                          {notification.time}
                        </span>
                      </div>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-ink-3">
                      {notification.message}
                    </p>
                    {notification.action && (
                      <button className="mt-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover">
                        {notification.action}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-6">
            <EmptyState
              icon={Inbox}
              title="All caught up"
              description="No notifications in this view."
            />
          </div>
        )}
      </Card>
    </PageShell>
  );
}
