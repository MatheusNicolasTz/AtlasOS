"use client";

import { memo, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  Activity,
  BarChart2,
  Bell,
  Briefcase,
  DollarSign,
  LayoutDashboard,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  ShoppingCart,
  Sparkles,
  Target,
  UserCheck,
  Users,
  X,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";

const COLLAPSE_KEY = "atlasos.sidebar-collapsed";

const navGroups = [
  {
    label: null,
    items: [{ name: "Dashboard", href: "/app", icon: LayoutDashboard }],
  },
  {
    label: "Operations",
    items: [
      { name: "Orders", href: "/app/orders", icon: ShoppingCart, badge: 12 },
      { name: "Inventory", href: "/app/inventory", icon: Package },
      { name: "Customers", href: "/app/customers", icon: Users },
    ],
  },
  {
    label: "Business",
    items: [
      { name: "CRM", href: "/app/crm", icon: Target },
      { name: "Finance", href: "/app/finance", icon: DollarSign },
      { name: "Projects", href: "/app/projects", icon: Briefcase },
    ],
  },
  {
    label: "Insights",
    items: [
      { name: "Employees", href: "/app/employees", icon: UserCheck },
      { name: "Analytics", href: "/app/analytics", icon: BarChart2 },
      { name: "Activity", href: "/app/notifications", icon: Activity },
    ],
  },
];

const bottomItems = [
  { name: "Settings", href: "/app/settings", icon: Settings },
  { name: "Notifications", href: "/app/notifications", icon: Bell, badge: 3 },
];

interface NavItemProps {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
  active: boolean;
  collapsed: boolean;
  onNavigate?: () => void;
}

const NavItem = memo(function NavItem({
  name,
  href,
  icon: Icon,
  badge,
  active,
  collapsed,
  onNavigate,
}: NavItemProps) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      title={collapsed ? name : undefined}
      className={cn(
        "group relative flex h-9 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors duration-150",
        collapsed && "justify-center px-0",
        active
          ? "bg-primary/10 text-primary"
          : "text-ink-2 hover:bg-surface-2 hover:text-ink"
      )}
    >
      {active && !collapsed && (
        <span className="absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-primary" />
      )}
      <Icon className="h-4 w-4 shrink-0" />
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{name}</span>
          {badge !== undefined && (
            <span
              className={cn(
                "flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold",
                active ? "bg-primary/15 text-primary" : "bg-surface-3 text-ink-3"
              )}
            >
              {badge}
            </span>
          )}
        </>
      )}
    </Link>
  );
});

function SidebarContent({
  collapsed,
  onNavigate,
  onToggleCollapse,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
  onToggleCollapse?: () => void;
}) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/app" ? pathname === "/app" : pathname.startsWith(href);

  return (
    <>
      {/* Logo */}
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-border px-4",
          collapsed && "justify-center px-0"
        )}
      >
        <Link href="/app" className="flex min-w-0 items-center gap-3" onClick={onNavigate}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
            <Zap className="h-4 w-4 text-on-primary" />
          </span>
          {!collapsed && (
            <span className="truncate text-sm font-semibold tracking-tight text-ink">
              AtlasOS
            </span>
          )}
        </Link>
        {!collapsed && onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
            className="ml-auto flex h-8 w-8 items-center justify-center rounded-md text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Expand control (collapsed state) */}
      {collapsed && onToggleCollapse && (
        <div className="flex justify-center pt-3">
          <button
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="flex h-9 w-9 items-center justify-center rounded-md text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto overflow-x-hidden px-3 py-4">
        {navGroups.map((group, gi) => (
          <div key={gi} className="space-y-0.5">
            {group.label && !collapsed && (
              <p className="mb-2 px-3 text-xs font-medium text-ink-3">
                {group.label}
              </p>
            )}
            {group.items.map((item) => (
              <NavItem
                key={item.href + item.name}
                {...item}
                active={isActive(item.href)}
                collapsed={collapsed}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ))}
      </nav>

      {/* Atlas AI */}
      <div className="px-3 pb-2">
        <Link
          href="/app/ai"
          onClick={onNavigate}
          title={collapsed ? "Atlas AI" : undefined}
          className={cn(
            "flex h-9 items-center gap-3 rounded-md border px-3 text-sm font-medium transition-all duration-150",
            collapsed && "justify-center px-0",
            isActive("/app/ai")
              ? "border-border-strong bg-surface-3 text-ink"
              : "border-border bg-surface text-ink-2 hover:border-border-strong hover:text-ink"
          )}
        >
          <Sparkles className="h-4 w-4 shrink-0" />
          {!collapsed && <span className="truncate">Atlas AI</span>}
        </Link>
      </div>

      {/* Bottom */}
      <div className="space-y-0.5 border-t border-border px-3 py-3">
        {bottomItems.map((item) => (
          <NavItem
            key={item.href + item.name}
            {...item}
            active={isActive(item.href)}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ))}
        <div
          className={cn(
            "mt-2 flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 transition-colors duration-150 hover:bg-surface-2",
            collapsed && "justify-center px-0"
          )}
        >
          <Avatar name="John Doe" initials="JD" size="sm" />
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-ink">John Doe</p>
              <p className="truncate text-xs text-ink-3">Admin</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ mobileOpen, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(window.localStorage.getItem(COLLAPSE_KEY) === "1");
  }, []);

  const toggleCollapsed = () => {
    setCollapsed((value) => {
      window.localStorage.setItem(COLLAPSE_KEY, value ? "0" : "1");
      return !value;
    });
  };

  return (
    <>
      {/* Desktop */}
      <m.aside
        animate={{ width: collapsed ? 68 : 248 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="hidden h-screen shrink-0 flex-col border-r border-border bg-sidebar lg:flex"
      >
        <SidebarContent collapsed={collapsed} onToggleCollapse={toggleCollapsed} />
      </m.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-overlay/50 backdrop-blur-sm lg:hidden"
              onClick={onMobileClose}
            />
            <m.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-border bg-sidebar lg:hidden"
            >
              <button
                onClick={onMobileClose}
                aria-label="Close menu"
                className="absolute right-3 top-4 flex h-8 w-8 items-center justify-center rounded-md text-ink-3 hover:bg-surface-2 hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
              <SidebarContent collapsed={false} onNavigate={onMobileClose} />
            </m.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
