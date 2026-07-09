"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  BarChart2,
  Bell,
  Briefcase,
  DollarSign,
  LayoutDashboard,
  Package,
  Search,
  Settings,
  ShoppingCart,
  Sparkles,
  Target,
  UserCheck,
  Users,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const commands = [
  { id: "dashboard", label: "Dashboard", description: "Overview & KPIs", icon: LayoutDashboard, href: "/app", group: "Navigation" },
  { id: "crm", label: "CRM", description: "Pipeline & deals", icon: Target, href: "/app/crm", group: "Navigation" },
  { id: "inventory", label: "Inventory", description: "Products & stock", icon: Package, href: "/app/inventory", group: "Navigation" },
  { id: "orders", label: "Orders", description: "Manage orders", icon: ShoppingCart, href: "/app/orders", group: "Navigation" },
  { id: "customers", label: "Customers", description: "Customer directory", icon: Users, href: "/app/customers", group: "Navigation" },
  { id: "finance", label: "Finance", description: "Invoices & cash flow", icon: DollarSign, href: "/app/finance", group: "Navigation" },
  { id: "employees", label: "Employees", description: "Team & HR", icon: UserCheck, href: "/app/employees", group: "Navigation" },
  { id: "projects", label: "Projects", description: "Milestones & tasks", icon: Briefcase, href: "/app/projects", group: "Navigation" },
  { id: "analytics", label: "Analytics", description: "Reports & insights", icon: BarChart2, href: "/app/analytics", group: "Navigation" },
  { id: "ai", label: "Atlas AI", description: "AI business assistant", icon: Sparkles, href: "/app/ai", group: "Navigation" },
  { id: "settings", label: "Settings", description: "App configuration", icon: Settings, href: "/app/settings", group: "Navigation" },
  { id: "notifications", label: "Notifications", description: "Alerts & updates", icon: Bell, href: "/app/notifications", group: "Navigation" },
  { id: "new-order", label: "New Order", description: "Create a purchase order", icon: Zap, href: "/app/orders", group: "Quick Actions" },
  { id: "new-deal", label: "New Deal", description: "Add deal to pipeline", icon: Zap, href: "/app/crm", group: "Quick Actions" },
  { id: "new-invoice", label: "New Invoice", description: "Generate an invoice", icon: Zap, href: "/app/finance", group: "Quick Actions" },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filtered = useMemo(() => {
    if (!query) return commands.slice(0, 8);
    const q = query.toLowerCase();
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSelect = useCallback(
    (href: string) => {
      router.push(href);
      onClose();
      setQuery("");
    },
    [router, onClose]
  );

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") return onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => Math.max(s - 1, 0));
      } else if (e.key === "Enter" && filtered[selected]) {
        handleSelect(filtered[selected].href);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, filtered, selected, handleSelect, onClose]);

  const grouped = useMemo(
    () =>
      filtered.reduce<Record<string, typeof commands>>((acc, cmd) => {
        (acc[cmd.group] ??= []).push(cmd);
        return acc;
      }, {}),
    [filtered]
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-overlay/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <m.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-[18%] z-50 w-[calc(100%-32px)] max-w-xl -translate-x-1/2"
            role="dialog"
            aria-label="Command palette"
          >
            <div className="overflow-hidden rounded-xl border border-border-strong bg-surface">
              {/* Input */}
              <div className="flex items-center gap-3 border-b border-border px-4 py-4">
                <Search className="h-4 w-4 shrink-0 text-ink-3" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelected(0);
                  }}
                  placeholder="Search pages, actions…"
                  className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
                />
                <kbd className="rounded border border-border bg-surface-2 px-1.5 py-0.5 text-xs text-ink-3">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-80 overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <div className="px-4 py-10 text-center text-sm text-ink-3">
                    No results for &ldquo;{query}&rdquo;
                  </div>
                ) : (
                  Object.entries(grouped).map(([group, items]) => (
                    <div key={group}>
                      <p className="px-4 py-1.5 text-xs font-medium text-ink-3">
                        {group}
                      </p>
                      {items.map((cmd) => {
                        const idx = filtered.indexOf(cmd);
                        const isSelected = idx === selected;
                        return (
                          <button
                            key={cmd.id}
                            onClick={() => handleSelect(cmd.href)}
                            onMouseEnter={() => setSelected(idx)}
                            className={cn(
                              "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors",
                              isSelected ? "bg-primary/10" : "hover:bg-surface-2"
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-md",
                                isSelected
                                  ? "bg-primary/15 text-primary"
                                  : "bg-surface-2 text-ink-3"
                              )}
                            >
                              <cmd.icon className="h-4 w-4" />
                            </span>
                            <span className="min-w-0 flex-1 truncate">
                              <span
                                className={cn(
                                  "text-sm font-medium",
                                  isSelected ? "text-ink" : "text-ink-2"
                                )}
                              >
                                {cmd.label}
                              </span>
                              <span className="ml-2 text-xs text-ink-3">
                                {cmd.description}
                              </span>
                            </span>
                            {isSelected && (
                              <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-border px-4 py-2.5 text-xs text-ink-3">
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-surface-2 px-1 py-0.5">↑</kbd>
                    <kbd className="rounded border border-border bg-surface-2 px-1 py-0.5">↓</kbd>
                    Navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-surface-2 px-1 py-0.5">↵</kbd>
                    Select
                  </span>
                </span>
                <span>AtlasOS</span>
              </div>
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
