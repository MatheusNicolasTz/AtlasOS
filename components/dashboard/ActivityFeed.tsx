"use client";

import { memo } from "react";
import {
  AlertTriangle,
  DollarSign,
  ShoppingCart,
  Target,
  User,
  UserCheck,
  Zap,
} from "lucide-react";
import { activityFeed, type ActivityItem } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { Card, CardHeader } from "@/components/ui/Card";
import { type Tone, toneSoftBg, toneText } from "@/components/ui/tones";

const typeConfig: Record<ActivityItem["type"], { icon: React.ElementType; tone: Tone }> = {
  order: { icon: ShoppingCart, tone: "primary" },
  deal: { icon: Target, tone: "success" },
  alert: { icon: AlertTriangle, tone: "warning" },
  finance: { icon: DollarSign, tone: "primary" },
  employee: { icon: UserCheck, tone: "neutral" },
  customer: { icon: User, tone: "neutral" },
  system: { icon: Zap, tone: "neutral" },
};

export const ActivityFeed = memo(function ActivityFeed() {
  const items = activityFeed.slice(0, 7);

  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Recent activity"
        action={
          <button className="text-sm font-medium text-primary transition-colors hover:text-primary-hover">
            View all
          </button>
        }
      />

      <div className="-mx-2 flex-1">
        {items.map((item, i) => {
          const config = typeConfig[item.type];
          return (
            <div
              key={item.id}
              className="group relative flex cursor-pointer gap-3 rounded-lg px-2 py-3 transition-colors hover:bg-surface-2"
            >
              {/* timeline connector */}
              {i < items.length - 1 && (
                <span className="absolute left-[23px] top-11 h-[calc(100%-28px)] w-px bg-border" />
              )}
              <span
                className={cn(
                  "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                  toneSoftBg[config.tone],
                  toneText[config.tone]
                )}
              >
                <config.icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium leading-snug text-ink">
                    {item.title}
                  </p>
                  <span className="shrink-0 whitespace-nowrap text-xs text-ink-3">
                    {item.time}
                  </span>
                </div>
                <p className="mt-0.5 line-clamp-2 text-sm leading-snug text-ink-3">
                  {item.description}
                </p>
                {item.meta && (
                  <span className="mt-1.5 inline-block rounded bg-surface-3 px-1.5 py-0.5 text-xs font-medium text-ink-2">
                    {item.meta}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
});

export default ActivityFeed;
