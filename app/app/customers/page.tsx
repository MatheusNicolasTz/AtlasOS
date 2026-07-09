"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Plus, ShieldAlert, TrendingUp, Users } from "lucide-react";
import { customers, type Customer } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { EmptyState } from "@/components/ui/EmptyState";
import { type Tone } from "@/components/ui/tones";

const statusConfig: Record<Customer["status"], { label: string; tone: Tone }> = {
  active: { label: "Active", tone: "success" },
  "at-risk": { label: "At risk", tone: "warning" },
  churned: { label: "Churned", tone: "danger" },
};

const SEGMENTS = ["All", "enterprise", "mid-market", "smb"] as const;
const STATUSES = ["All", "active", "at-risk", "churned"] as const;

export default function CustomersPage() {
  const [search, setSearch] = useState("");
  const [segment, setSegment] = useState<(typeof SEGMENTS)[number]>("All");
  const [status, setStatus] = useState<(typeof STATUSES)[number]>("All");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return customers.filter((customer) => {
      const matchesSegment = segment === "All" || customer.segment === segment;
      const matchesStatus = status === "All" || customer.status === status;
      const haystack =
        `${customer.name} ${customer.company} ${customer.email}`.toLowerCase();
      return matchesSegment && matchesStatus && haystack.includes(q);
    });
  }, [search, segment, status]);

  const activeCount = customers.filter((c) => c.status === "active").length;
  const atRiskCount = customers.filter((c) => c.status === "at-risk").length;
  const totalLtv = customers.reduce((sum, c) => sum + c.ltv, 0);

  return (
    <PageShell>
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Active customers" value={activeCount} hint="Healthy accounts" icon={Users} tone="primary" delay={0} />
        <StatCard label="At risk" value={atRiskCount} hint="Need follow-up" icon={ShieldAlert} tone="warning" delay={1} />
        <StatCard
          label="Lifetime value"
          value={totalLtv}
          format={(v) => formatCurrency(v, "USD", true)}
          hint="Across customer base"
          icon={TrendingUp}
          tone="success"
          delay={2}
        />
      </div>

      {/* Directory */}
      <Card flush>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4 md:px-6">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <SearchInput
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customers…"
              containerClassName="w-full sm:w-64"
            />
            <SegmentedControl options={SEGMENTS} value={segment} onChange={setSegment} />
            <SegmentedControl options={STATUSES} value={status} onChange={setStatus} />
          </div>
          <Button variant="primary" icon={Plus}>
            Add customer
          </Button>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 p-4 md:p-6 lg:grid-cols-2">
            {filtered.map((customer) => (
              <Card key={customer.id} interactive className="flex flex-col p-5">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={customer.name} size="lg" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {customer.name}
                      </p>
                      <p className="truncate text-sm text-ink-3">
                        {customer.company}
                      </p>
                    </div>
                  </div>
                  <Badge tone={statusConfig[customer.status].tone}>
                    {statusConfig[customer.status].label}
                  </Badge>
                </div>

                <div className="mb-4 flex items-center gap-2">
                  <Badge tone="neutral" className="capitalize">
                    {customer.segment}
                  </Badge>
                  <Badge tone="neutral">{customer.region}</Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 rounded-lg bg-surface-2 p-4">
                  <div>
                    <p className="text-xs font-medium text-ink-3">LTV</p>
                    <p className="mt-1 text-sm font-semibold tabular-nums text-ink">
                      {formatCurrency(customer.ltv)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink-3">Orders</p>
                    <p className="mt-1 text-sm font-semibold tabular-nums text-ink">
                      {customer.orders}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-ink-3">CSAT</p>
                    <p className="mt-1 text-sm font-semibold tabular-nums text-ink">
                      {customer.csat}%
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                  <p className="text-xs text-ink-3">
                    Last order {customer.lastOrder}
                  </p>
                  <button className="inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary-hover">
                    Profile <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="p-6">
            <EmptyState
              icon={Users}
              title="No customers found"
              description="No customers match the selected filters."
            />
          </div>
        )}
      </Card>
    </PageShell>
  );
}
