"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  Bell,
  CheckCheck,
  ChevronRight,
  LogOut,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { notifications } from "@/lib/mock-data";
import { useTheme } from "@/components/theme/ThemeProvider";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";

const pageTitles: Record<string, string> = {
  "/app": "Dashboard",
  "/app/crm": "CRM",
  "/app/inventory": "Inventory",
  "/app/orders": "Orders",
  "/app/customers": "Customers",
  "/app/finance": "Finance",
  "/app/employees": "Employees",
  "/app/projects": "Projects",
  "/app/analytics": "Analytics",
  "/app/ai": "Atlas AI",
  "/app/settings": "Settings",
  "/app/notifications": "Notifications",
};

/** Closes the dropdown on outside click / Escape. */
function useDismiss(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  return ref;
}

const dropdownMotion = {
  initial: { opacity: 0, y: -4, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -4, scale: 0.98 },
  transition: { duration: 0.15, ease: [0.16, 1, 0.3, 1] as const },
};

function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const dark = resolvedTheme === "dark";
  return (
    <button
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-md text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 8, opacity: 0, rotate: -30 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -8, opacity: 0, rotate: 30 }}
          transition={{ duration: 0.18 }}
          className="flex"
        >
          {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </m.span>
      </AnimatePresence>
    </button>
  );
}

function NotificationsMenu() {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  const unread = notifications.filter((n) => !n.read);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Notifications"
        className={cn(
          "relative flex h-9 w-9 items-center justify-center rounded-md transition-colors",
          open ? "bg-surface-2 text-ink" : "text-ink-3 hover:bg-surface-2 hover:text-ink"
        )}
      >
        <Bell className="h-4 w-4" />
        {unread.length > 0 && (
          <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-primary ring-2 ring-surface" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            {...dropdownMotion}
            className="absolute right-0 top-11 z-50 w-80 overflow-hidden rounded-xl border border-border-strong bg-surface"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <p className="text-sm font-semibold text-ink">Notifications</p>
              {unread.length > 0 && (
                <Badge tone="primary">{unread.length} new</Badge>
              )}
            </div>
            <div className="max-h-80 overflow-y-auto py-1">
              {notifications.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 px-4 py-3 transition-colors hover:bg-surface-2"
                >
                  <span
                    className={cn(
                      "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                      item.read ? "bg-surface-3" : "bg-primary"
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">
                      {item.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-3">
                      {item.message}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-ink-3">{item.time}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-border px-2 py-2">
              <button className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink">
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </button>
              <Link
                href="/app/notifications"
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
              >
                View all
              </Link>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));

  const items = [
    { label: "Profile", icon: User },
    { label: "Settings", icon: Settings, href: "/app/settings" },
  ];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
        className={cn(
          "flex items-center rounded-full transition-shadow",
          open && "ring-2 ring-primary/30"
        )}
      >
        <Avatar name="John Doe" initials="JD" size="md" />
      </button>

      <AnimatePresence>
        {open && (
          <m.div
            {...dropdownMotion}
            className="absolute right-0 top-11 z-50 w-60 overflow-hidden rounded-xl border border-border-strong bg-surface"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Avatar name="John Doe" initials="JD" size="md" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">John Doe</p>
                <p className="truncate text-xs text-ink-3">john@atlasos.io</p>
              </div>
            </div>
            <div className="p-1">
              {items.map((item) =>
                item.href ? (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
                  >
                    <item.icon className="h-4 w-4 text-ink-3" />
                    {item.label}
                  </Link>
                ) : (
                  <button
                    key={item.label}
                    className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink"
                  >
                    <item.icon className="h-4 w-4 text-ink-3" />
                    {item.label}
                  </button>
                )
              )}
            </div>
            <div className="border-t border-border p-1">
              <button className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-danger transition-colors hover:bg-danger/10">
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface HeaderProps {
  onCommandPalette: () => void;
  onMobileMenu: () => void;
}

export function Header({ onCommandPalette, onMobileMenu }: HeaderProps) {
  const pathname = usePathname();
  const title = pageTitles[pathname] ?? "AtlasOS";

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-bg/90 px-4 backdrop-blur-md md:px-6">
      {/* Left: mobile menu + breadcrumbs */}
      <div className="flex min-w-0 items-center gap-2">
        <button
          onClick={onMobileMenu}
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-md text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>
        <nav className="flex min-w-0 items-center gap-1.5 text-sm" aria-label="Breadcrumb">
          <Link
            href="/app"
            className="hidden text-ink-3 transition-colors hover:text-ink sm:block"
          >
            AtlasOS
          </Link>
          <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-ink-3 sm:block" />
          <m.span
            key={pathname}
            initial={{ opacity: 0, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="truncate font-medium text-ink"
          >
            {title}
          </m.span>
        </nav>
      </div>

      {/* Right: search, theme, notifications, profile */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onCommandPalette}
          className="group flex h-9 items-center gap-2 rounded-md border border-border bg-surface px-3 text-sm text-ink-3 transition-all hover:border-border-strong hover:text-ink-2 sm:w-64"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="hidden flex-1 text-left sm:block">Search…</span>
          <kbd className="hidden items-center gap-0.5 rounded border border-border bg-surface-2 px-1.5 py-0.5 text-xs text-ink-3 sm:flex">
            ⌘K
          </kbd>
        </button>

        <ThemeToggle />
        <NotificationsMenu />
        <div className="mx-1.5 hidden h-5 w-px bg-border sm:block" />
        <ProfileMenu />
      </div>
    </header>
  );
}
