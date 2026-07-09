"use client";

import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Clock,
  Plus,
} from "lucide-react";
import { projects, type ProjectStatus } from "@/lib/mock-data";
import { cn, formatCurrency } from "@/lib/utils";
import { PageShell } from "@/components/ui/PageShell";
import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { type Tone } from "@/components/ui/tones";

const statusConfig: Record<
  ProjectStatus,
  { label: string; tone: Tone; icon: React.ElementType }
> = {
  "on-track": { label: "On track", tone: "success", icon: CheckCircle2 },
  "at-risk": { label: "At risk", tone: "warning", icon: AlertTriangle },
  delayed: { label: "Delayed", tone: "danger", icon: Clock },
  completed: { label: "Completed", tone: "neutral", icon: CheckCircle2 },
};

const priorityTone: Record<string, Tone> = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};

export default function ProjectsPage() {
  const onTrack = projects.filter((p) => p.status === "on-track").length;
  const atRisk = projects.filter(
    (p) => p.status === "at-risk" || p.status === "delayed"
  ).length;
  const completed = projects.filter((p) => p.status === "completed").length;
  const totalBudget = projects.reduce((s, p) => s + p.budget, 0);
  const totalSpent = projects.reduce((s, p) => s + p.spent, 0);

  return (
    <PageShell>
      {/* KPIs */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active projects" value={projects.length - completed} hint={`${onTrack} on track`} icon={Briefcase} tone="primary" delay={0} />
        <StatCard label="At risk" value={atRisk} hint="Need attention" icon={AlertTriangle} tone="warning" delay={1} />
        <StatCard label="Completed" value={completed} hint="This quarter" icon={CheckCircle2} tone="success" delay={2} />
        <StatCard
          label="Total budget"
          value={totalBudget}
          format={(v) => formatCurrency(v, "USD", true)}
          hint={`${formatCurrency(totalSpent, "USD", true)} spent`}
          tone="primary"
          delay={3}
        />
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-ink-3">Showing {projects.length} projects</p>
        <Button variant="primary" icon={Plus}>
          New project
        </Button>
      </div>

      {/* Project cards */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        {projects.map((project) => {
          const config = statusConfig[project.status];
          const budgetPct = (project.spent / project.budget) * 100;
          const StatusIcon = config.icon;

          return (
            <Card key={project.id} interactive className="flex flex-col">
              {/* Header */}
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-semibold text-ink">
                      {project.name}
                    </h3>
                    <Badge tone={priorityTone[project.priority]} className="capitalize">
                      {project.priority}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-ink-3">
                    {project.description}
                  </p>
                </div>
                <Badge tone={config.tone} className="shrink-0">
                  <StatusIcon className="h-3 w-3" />
                  {config.label}
                </Badge>
              </div>

              {/* Progress */}
              <div className="mb-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-ink-3">Progress</span>
                  <span className="text-sm font-semibold tabular-nums text-ink">
                    {project.progress}%
                  </span>
                </div>
                <ProgressBar value={project.progress} tone={config.tone} className="h-2" />
              </div>

              {/* Stats */}
              <div className="mb-5 grid grid-cols-3 gap-4 rounded-lg bg-surface-2 p-4">
                <div>
                  <p className="text-xs font-medium text-ink-3">Tasks</p>
                  <p className="mt-1 text-sm font-semibold tabular-nums text-ink">
                    {project.tasks.completed}/{project.tasks.total}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-3">Due</p>
                  <p className="mt-1 text-sm font-medium text-ink-2">
                    {project.dueDate}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-ink-3">Budget used</p>
                  <p
                    className={cn(
                      "mt-1 text-sm font-semibold tabular-nums",
                      budgetPct > 90 ? "text-warning" : "text-ink"
                    )}
                  >
                    {budgetPct.toFixed(0)}%
                  </p>
                </div>
              </div>

              {/* Team + budget */}
              <div className="mt-auto flex items-center justify-between">
                <div className="flex -space-x-2">
                  {project.team.map((member, mi) => (
                    <Avatar
                      key={mi}
                      name={member}
                      size="sm"
                      className="ring-2 ring-surface"
                    />
                  ))}
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-3 text-[10px] font-semibold text-ink-3 ring-2 ring-surface">
                    {project.team.length}
                  </span>
                </div>
                <span className="text-xs tabular-nums text-ink-3">
                  {formatCurrency(project.budget, "USD", true)} budget
                </span>
              </div>
            </Card>
          );
        })}
      </div>
    </PageShell>
  );
}
