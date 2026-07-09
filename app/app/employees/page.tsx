"use client";

import { useMemo, useState } from "react";
import { Plus, Users } from "lucide-react";
import { employees } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProgressBar } from "@/components/ui/ProgressBar";

const departments = ["All", "Engineering", "Sales", "Design", "Analytics", "Support", "Marketing", "Finance"];

const statusDot: Record<string, string> = {
  online: "bg-success",
  away: "bg-warning",
  offline: "bg-ink-3/50",
};

export default function EmployeesPage() {
  const [search, setSearch] = useState("");
  const [dept, setDept] = useState("All");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return employees.filter(
      (e) =>
        (dept === "All" || e.department === dept) &&
        (e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q))
    );
  }, [search, dept]);

  const onlineCount = employees.filter((e) => e.status === "online").length;
  const avgProductivity = Math.round(
    employees.reduce((s, e) => s + e.productivity, 0) / employees.length
  );
  const avgAttendance = Math.round(
    employees.reduce((s, e) => s + e.attendance, 0) / employees.length
  );

  return (
    <PageShell>
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total employees" value={employees.length} hint="Across all departments" icon={Users} tone="primary" delay={0} />
        <StatCard label="Online now" value={onlineCount} hint="Active right now" tone="success" delay={1} />
        <StatCard label="Avg productivity" value={avgProductivity} format={(v) => `${Math.round(v)}%`} hint="This week" tone="primary" delay={2} />
        <StatCard label="Avg attendance" value={avgAttendance} format={(v) => `${Math.round(v)}%`} hint="This month" tone="primary" delay={3} />
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <SearchInput
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search employees…"
            containerClassName="w-full sm:w-64"
          />
          <SegmentedControl
            options={departments}
            value={dept}
            onChange={setDept}
            className="max-w-full overflow-x-auto"
          />
        </div>
        <Button variant="primary" icon={Plus}>
          Add employee
        </Button>
      </div>

      {/* Directory */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((emp) => (
            <Card key={emp.id} interactive className="flex flex-col p-5">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="relative">
                  <Avatar name={emp.name} initials={emp.avatar} size="lg" />
                  <span
                    className={cn(
                      "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-surface",
                      statusDot[emp.status]
                    )}
                  />
                </div>
                <Badge tone="neutral">{emp.department}</Badge>
              </div>

              <p className="truncate text-sm font-semibold text-ink">{emp.name}</p>
              <p className="mt-0.5 truncate text-sm text-ink-3">{emp.role}</p>
              <p className="mt-0.5 truncate text-xs text-ink-3">{emp.location}</p>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <p className="text-xs font-medium text-ink-3">Productivity</p>
                    <p className="text-xs font-semibold tabular-nums text-ink">
                      {emp.productivity}%
                    </p>
                  </div>
                  <ProgressBar value={emp.productivity} className="h-1" />
                </div>
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <p className="text-xs font-medium text-ink-3">Attendance</p>
                    <p className="text-xs font-semibold tabular-nums text-ink">
                      {emp.attendance}%
                    </p>
                  </div>
                  <ProgressBar value={emp.attendance} tone="success" className="h-1" />
                </div>
              </div>

              <p className="mt-4 truncate border-t border-border pt-3 text-xs text-ink-3">
                {emp.email}
              </p>
            </Card>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Users}
          title="No employees found"
          description="No team members match your search."
        />
      )}
    </PageShell>
  );
}
