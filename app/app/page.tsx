"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import {
  Activity,
  DollarSign,
  Package,
  ShoppingCart,
  Star,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import {
  dashboardMetrics,
  inventoryProducts,
  recentOrders,
  weeklyCustomers,
  weeklyOrders,
  weeklyRevenue,
} from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card, CardHeader } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { type Tone } from "@/components/ui/tones";

/* recharts stays out of the critical bundle */
const RevenueChart = dynamic(
  () => import("@/components/dashboard/RevenueChart"),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-xl border border-border bg-surface p-6">
        <div className="skeleton mb-4 h-4 w-36" />
        <div className="skeleton mb-6 h-8 w-28" />
        <div className="skeleton h-64 w-full" />
      </div>
    ),
  }
);

const orderTone: Record<string, Tone> = {
  pending: "warning",
  processing: "primary",
  shipped: "primary",
  delivered: "success",
  cancelled: "danger",
};

const stockTone: Record<string, Tone> = {
  healthy: "success",
  low: "warning",
  critical: "danger",
  overstocked: "neutral",
};

const compactCurrency = (v: number) => formatCurrency(v, "USD", true);

export default function DashboardPage() {
  const topProducts = inventoryProducts.slice(0, 5);
  const orders = recentOrders.slice(0, 5);

  return (
    <PageShell>
      {/* Welcome */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-ink">
            Good morning, John
          </h1>
          <p className="mt-1 text-sm text-ink-3">
            Here&apos;s what&apos;s happening with your business today — July 8
          </p>
        </div>
        <Badge tone="success" dot>
          All systems operational
        </Badge>
      </div>

      {/* Primary KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total revenue"
          value={dashboardMetrics.revenue.value}
          delta={dashboardMetrics.revenue.change}
          hint="vs last month"
          format={compactCurrency}
          sparkline={weeklyRevenue}
          icon={DollarSign}
          tone="primary"
          delay={0}
        />
        <StatCard
          label="Active orders"
          value={dashboardMetrics.orders.value}
          delta={dashboardMetrics.orders.change}
          hint="vs last month"
          sparkline={weeklyOrders}
          icon={ShoppingCart}
          tone="primary"
          delay={1}
        />
        <StatCard
          label="Total customers"
          value={dashboardMetrics.customers.value}
          delta={dashboardMetrics.customers.change}
          hint="vs last month"
          sparkline={weeklyCustomers}
          icon={Users}
          tone="primary"
          delay={2}
        />
        <StatCard
          label="Net cash flow"
          value={dashboardMetrics.cashFlow.value}
          delta={dashboardMetrics.cashFlow.change}
          hint="this month"
          format={compactCurrency}
          icon={TrendingUp}
          tone="success"
          delay={3}
        />
      </div>

      {/* Secondary KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Monthly recurring"
          value={dashboardMetrics.mrr.value}
          delta={dashboardMetrics.mrr.change}
          hint="vs last month"
          format={compactCurrency}
          icon={Activity}
          tone="primary"
          delay={4}
        />
        <StatCard
          label="Inventory health"
          value={dashboardMetrics.inventory.value}
          delta={dashboardMetrics.inventory.change}
          hint="in stock"
          format={(v) => `${Math.round(v)}%`}
          icon={Package}
          tone="warning"
          delay={5}
        />
        <StatCard
          label="Customer satisfaction"
          value={dashboardMetrics.satisfaction.value}
          delta={dashboardMetrics.satisfaction.change}
          hint="CSAT score"
          format={(v) => `${Math.round(v)}%`}
          icon={Star}
          tone="success"
          delay={6}
        />
        <StatCard
          label="Team members"
          value={dashboardMetrics.employees.value}
          delta={6}
          hint="4 new this week"
          icon={UserCheck}
          tone="primary"
          delay={7}
        />
      </div>

      {/* Chart + activity */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <RevenueChart />
        <ActivityFeed />
      </div>

      {/* Recent orders + inventory highlights */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader
            title="Recent orders"
            action={
              <Link
                href="/app/orders"
                className="text-sm font-medium text-primary transition-colors hover:text-primary-hover"
              >
                View all
              </Link>
            }
          />
          <div className="-mx-2 flex-1 space-y-1">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-surface-2"
              >
                <Avatar name={order.customer} initials={order.avatar} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">
                    {order.customer}
                  </p>
                  <p className="text-xs text-ink-3">{order.orderNumber}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-sm font-semibold tabular-nums text-ink">
                    {formatCurrency(order.total)}
                  </span>
                  <Badge tone={orderTone[order.status]} className="capitalize">
                    {order.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="flex flex-col">
          <CardHeader
            title="Inventory highlights"
            action={
              <Link
                href="/app/inventory"
                className="text-sm font-medium text-primary transition-colors hover:text-primary-hover"
              >
                View all
              </Link>
            }
          />
          <div className="-mx-2 flex-1 space-y-1">
            {topProducts.map((product) => (
              <div
                key={product.id}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-surface-2"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-3 text-ink-3">
                  <Package className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">
                    {product.name}
                  </p>
                  <div className="mt-1.5 flex items-center gap-3">
                    <ProgressBar
                      value={Math.min((product.stock / 200) * 100, 100)}
                      tone={stockTone[product.status]}
                      className="h-1 flex-1"
                    />
                    <span className="shrink-0 text-xs font-medium text-ink-3">
                      {product.stock} units
                    </span>
                  </div>
                </div>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">
                  {formatCurrency(product.price)}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
