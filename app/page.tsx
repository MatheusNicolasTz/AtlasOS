import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart2,
  Briefcase,
  DollarSign,
  Package,
  ShoppingCart,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import "./landing.css";

export const metadata: Metadata = {
  title: "AtlasOS — Everything your team needs in one place",
  description:
    "AtlasOS centralizes operations, inventory, finance, customers and AI into a single workspace.",
};

/* --- small building blocks ------------------------------------------ */

function MiniStat({
  label,
  value,
  delta,
  hint,
  highlighted = false,
}: {
  label: string;
  value: string;
  delta: string;
  hint: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className="flex-1 border bg-white p-4"
      style={{
        borderColor: highlighted ? "#2f6bff" : "var(--l-line)",
        boxShadow: highlighted ? "0 0 0 1px #2f6bff" : undefined,
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px]" style={{ color: "var(--l-ink-3)" }}>
            {label}
          </p>
          <p className="mt-1 text-lg font-semibold tracking-tight">{value}</p>
        </div>
        <span
          className="flex h-7 w-7 items-center justify-center text-[12px]"
          style={{ background: "#e4efe4", color: "#3c6a45" }}
        >
          $
        </span>
      </div>
      <svg viewBox="0 0 96 24" className="mt-2 h-6 w-full" aria-hidden>
        <polyline
          points="0,20 14,14 28,17 42,10 56,13 70,7 84,9 96,3"
          fill="none"
          stroke="#7aa083"
          strokeWidth="1.6"
        />
      </svg>
      <p className="mt-2 text-[10px]" style={{ color: "var(--l-ink-3)" }}>
        <span style={{ color: "#3c6a45", background: "#e4efe4", padding: "2px 5px" }}>
          {delta}
        </span>{" "}
        {hint}
      </p>
    </div>
  );
}

const modules = [
  { icon: ShoppingCart, name: "Orders", copy: "Track every order from checkout to delivery, with status and regions at a glance." },
  { icon: Package, name: "Inventory", copy: "Live stock levels with reorder alerts before an item ever runs out." },
  { icon: Target, name: "CRM", copy: "A visual pipeline of every deal — value, stage and close probability." },
  { icon: DollarSign, name: "Finance", copy: "Cash flow, invoices and overdue payments, impossible to miss." },
  { icon: Briefcase, name: "Projects", copy: "Progress, budgets and deadlines for every initiative in flight." },
  { icon: BarChart2, name: "Analytics", copy: "Traffic, conversion and regional performance in clean reports." },
];

const stats = [
  { value: "$4.85M", label: "revenue tracked in the live demo" },
  { value: "2,847", label: "orders processed this week" },
  { value: "94%", label: "inventory health, monitored 24/7" },
  { value: "12", label: "modules in a single workspace" },
];

/* --- page ------------------------------------------------------------ */

export default function LandingPage() {
  return (
    <div className="landing">
      {/* Pochaevsk display font (falls back to Georgia) */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Pochaevsk&display=swap"
        rel="stylesheet"
      />

      {/* Announcement bar */}
      <div className="l-announce">
        <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-2 px-6 py-2.5 text-center lg:px-10">
          <span
            className="hidden h-1.5 w-1.5 sm:inline-block"
            style={{ background: "#7aa083" }}
          />
          <p>
            New — Atlas AI now reads your entire workspace.{" "}
            <Link href="/app/ai">See it in action</Link>
          </p>
        </div>
      </div>

      {/* Header */}
      <header className="l-header">
        <div className="mx-auto grid h-[72px] max-w-[1200px] grid-cols-[1fr_auto] items-center px-6 md:grid-cols-[1fr_auto_1fr] lg:px-10">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3">
            <span className="l-logo-mark">
              <Zap className="h-4 w-4" />
            </span>
            <span className="l-display text-xl leading-none">AtlasOS</span>
          </Link>

          {/* Centered editorial nav */}
          <nav className="hidden items-center gap-9 md:flex">
            <a href="#product" className="l-navlink">
              <span className="l-num">01</span>Product
            </a>
            <a href="#modules" className="l-navlink">
              <span className="l-num">02</span>Modules
            </a>
            <a href="#ai" className="l-navlink">
              <span className="l-num">03</span>Atlas AI
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center justify-end gap-6">
            <Link href="/app" className="l-signin hidden sm:block">
              Sign in
            </Link>
            <Link href="/app" className="l-btn-dark !px-5 !py-2.5">
              Open demo <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Opening hero */}
        <section className="pt-16 text-center md:pt-24">
          <p className="l-eyebrow">The AI business operating system</p>
          <h1 className="l-display mx-auto mt-6 max-w-4xl text-4xl md:text-[64px] md:leading-[1.05]">
            Run your entire company
            <br />
            from one screen.
          </h1>
          <p
            className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed"
            style={{ color: "var(--l-ink-2)" }}
          >
            Orders, inventory, finance, customers and projects — unified in a
            fast, beautiful workspace, with an AI assistant that actually
            understands your data.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/app" className="l-btn-dark">
              Open the live demo <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#modules" className="l-btn-ghost">
              Explore modules
            </a>
          </div>

          {/* Product frame */}
          <div className="l-etch-green l-grain mt-16 p-4 sm:p-8 md:p-12">
            <div className="l-window relative text-left">
              <div className="l-window-bar">
                <span className="l-dot" />
                <span className="l-dot" />
                <span className="l-dot" />
                <span className="l-url">atlasos.app/dashboard</span>
              </div>
              <div className="grid md:grid-cols-[190px_1fr]">
                {/* Sidebar mock */}
                <aside
                  className="hidden border-r p-4 md:block"
                  style={{ borderColor: "var(--l-line)" }}
                >
                  <div className="mb-5 flex items-center gap-2">
                    <span
                      className="flex h-6 w-6 items-center justify-center"
                      style={{ background: "#1b1b18", color: "#fff" }}
                    >
                      <Zap className="h-3 w-3" />
                    </span>
                    <span className="text-sm font-semibold">AtlasOS</span>
                  </div>
                  <div className="space-y-1">
                    <div className="l-side-item is-active">
                      <span>Dashboard</span>
                    </div>
                    <div className="l-side-item">
                      <span>Orders</span>
                      <span style={{ color: "var(--l-ink-3)" }}>12</span>
                    </div>
                    <div className="l-side-item"><span>Inventory</span></div>
                    <div className="l-side-item"><span>CRM</span></div>
                    <div className="l-side-item"><span>Finance</span></div>
                    <div className="l-side-item"><span>Analytics</span></div>
                    <div className="l-side-item">
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3" /> Atlas AI
                      </span>
                    </div>
                  </div>
                </aside>

                {/* Main mock */}
                <div className="p-5 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-base font-semibold">Good morning, John.</p>
                      <p className="text-xs" style={{ color: "var(--l-ink-3)" }}>
                        Here&apos;s what needs your attention today.
                      </p>
                    </div>
                    <span
                      className="px-2.5 py-1 text-[11px] font-medium"
                      style={{ background: "#e4efe4", color: "#3c6a45" }}
                    >
                      ● All systems operational
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {[
                      { label: "Total revenue", value: "$591.0K", delta: "+7.8%" },
                      { label: "Active orders", value: "2,847", delta: "+12.4%" },
                      { label: "Customers", value: "4,203", delta: "+3.1%" },
                      { label: "Net cash flow", value: "$293K", delta: "+10.9%" },
                    ].map((tile) => (
                      <div
                        key={tile.label}
                        className="border p-3.5"
                        style={{ borderColor: "var(--l-line)" }}
                      >
                        <p className="text-[11px]" style={{ color: "var(--l-ink-3)" }}>
                          {tile.label}
                        </p>
                        <p className="mt-1 text-lg font-semibold tracking-tight">
                          {tile.value}
                        </p>
                        <p
                          className="mt-1 w-fit px-1.5 py-0.5 text-[10px] font-medium"
                          style={{ background: "#e4efe4", color: "#3c6a45" }}
                        >
                          {tile.delta}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 border p-4" style={{ borderColor: "var(--l-line)" }}>
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-semibold">Revenue overview</p>
                      <p className="text-[11px]" style={{ color: "var(--l-ink-3)" }}>
                        Last 12 months
                      </p>
                    </div>
                    <div className="l-chartbars" aria-hidden>
                      {[34, 48, 42, 58, 50, 66, 60, 74, 68, 84, 78, 96].map(
                        (h, i) => (
                          <span
                            key={i}
                            className={i === 11 ? "is-accent" : undefined}
                            style={{ height: `${h}%` }}
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trusted by */}
          <div className="mt-14 pb-4">
            <p className="l-eyebrow">Trusted by operations teams at</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
              {[
                "Northgate Capital",
                "Summit Logistics",
                "Meridian Health",
                "Clearview Retail",
                "Helios Manufacturing",
              ].map((name) => (
                <span key={name} className="l-trusted">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Feature intro */}
        <section id="product" className="pb-16 pt-14 md:pt-20">
          <p className="l-eyebrow">Management</p>
          <div className="mt-6 grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
            <h1 className="l-display text-4xl md:text-[56px] md:leading-[1.06]">
              Everything your team
              <br />
              needs in one place.
            </h1>
            <p className="max-w-md text-[15px] leading-relaxed" style={{ color: "var(--l-ink-2)" }}>
              AtlasOS centralizes operations, inventory, finance, customers and
              AI into a single workspace. Replace spreadsheets, reduce manual
              work and make better decisions every day.
            </p>
          </div>

          {/* Feature squares */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left: light etched card with dashboard mock */}
            <div className="l-etch-green l-grain flex flex-col justify-between p-8 md:p-12">
              <div className="relative max-w-md">
                <h2 className="l-display text-2xl md:text-[28px]">
                  Built for companies
                  <br />
                  that move faster.
                </h2>
                <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--l-ink-2)" }}>
                  Bring your operations, customers, inventory and finances into
                  one intelligent workspace. Eliminate manual processes, gain
                  real-time visibility and let AI help your team make faster,
                  better decisions.
                </p>
              </div>

              <div className="relative mt-10 border bg-white p-5" style={{ borderColor: "var(--l-line)" }}>
                <p className="text-sm font-semibold">Good morning, John.</p>
                <p className="text-[11px]" style={{ color: "var(--l-ink-3)" }}>
                  Here&apos;s what needs your attention today.
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <MiniStat
                    label="Total revenue"
                    value="$591.0K"
                    delta="+7.8%"
                    hint="vs last month"
                    highlighted
                  />
                  <MiniStat
                    label="Inventory health"
                    value="94%"
                    delta="+1.2%"
                    hint="in stock"
                  />
                </div>
              </div>
            </div>

            {/* Right: dark etched card with bars + CTA */}
            <div className="l-etch-gray l-grain p-6 md:p-8">
              <div className="l-etch-dark l-grain flex h-full flex-col justify-between p-8 text-white md:p-12">
                <div className="relative max-w-sm">
                  <h2 className="l-display text-2xl md:text-[28px]">
                    Your business deserves
                    <br />
                    better software.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.72)" }}>
                    We partner with ambitious companies to create
                    high-performance systems, intelligent automations and
                    modern digital products that drive long-term growth.
                  </p>
                  <Link href="/app" className="l-btn-light mt-8">
                    Let&apos;s build
                  </Link>
                </div>
                <div className="l-bars relative mt-12 h-40 md:h-48" aria-hidden>
                  <span style={{ height: "18%" }} />
                  <span style={{ height: "52%" }} />
                  <span style={{ height: "40%" }} />
                  <span style={{ height: "66%" }} />
                  <span style={{ height: "92%" }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modules */}
        <section id="modules" className="border-t py-20" style={{ borderColor: "var(--l-line)" }}>
          <p className="l-eyebrow">Modules</p>
          <div className="mt-6 grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
            <h2 className="l-display text-3xl md:text-[40px]">
              One workspace.
              <br />
              Every operation.
            </h2>
            <p className="max-w-md text-[15px] leading-relaxed" style={{ color: "var(--l-ink-2)" }}>
              Each module shares the same data, the same design language and
              the same speed — so nothing lives in a silo.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3" style={{ background: "var(--l-line)" }}>
            {modules.map((mod) => (
              <div key={mod.name} className="bg-[#fafaf8] p-8">
                <span
                  className="flex h-10 w-10 items-center justify-center"
                  style={{ background: "#ecf1ec", color: "#3c6a45" }}
                >
                  <mod.icon className="h-4 w-4" />
                </span>
                <h3 className="l-display mt-6 text-xl">{mod.name}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--l-ink-2)" }}>
                  {mod.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats band */}
        <section className="grid grid-cols-2 gap-px border-t lg:grid-cols-4" style={{ borderColor: "var(--l-line)", background: "var(--l-line)" }}>
          {stats.map((stat) => (
            <div key={stat.label} className="bg-[#f3f3f1] px-6 py-12">
              <p className="l-display text-3xl md:text-4xl">{stat.value}</p>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: "var(--l-ink-3)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* Atlas AI */}
        <section id="ai" className="border-t py-20" style={{ borderColor: "var(--l-line)" }}>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="max-w-md">
              <p className="l-eyebrow">Atlas AI</p>
              <h2 className="l-display mt-6 text-3xl md:text-[40px]">
                Ask your business anything.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed" style={{ color: "var(--l-ink-2)" }}>
                Atlas reads live data across every module. Instead of digging
                through reports, ask in plain language — what happened this
                week, why sales are up, what needs reordering — and act on the
                answer.
              </p>
              <Link href="/app/ai" className="l-btn-dark mt-8">
                Try Atlas AI <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Chat mock */}
            <div className="l-etch-green l-grain p-6 md:p-10">
              <div className="relative border bg-white p-6" style={{ borderColor: "var(--l-line)" }}>
                <div className="flex items-center gap-2 border-b pb-4" style={{ borderColor: "var(--l-line)" }}>
                  <span
                    className="flex h-7 w-7 items-center justify-center"
                    style={{ background: "#1b1b18", color: "#fff" }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-sm font-semibold">Atlas AI</p>
                </div>
                <div className="space-y-4 pt-5 text-sm">
                  <p
                    className="ml-auto w-fit max-w-[80%] px-4 py-2.5 text-white"
                    style={{ background: "#1b1b18" }}
                  >
                    What should I reorder?
                  </p>
                  <div
                    className="w-fit max-w-[92%] px-4 py-3 leading-relaxed"
                    style={{ background: "#f0f1ed", color: "var(--l-ink-2)" }}
                  >
                    Two items are critical: <strong style={{ color: "var(--l-ink)" }}>SecureKey HSM Module</strong>{" "}
                    (3 left) and <strong style={{ color: "var(--l-ink)" }}>ErgoSeries Keyboard Pro</strong>{" "}
                    (7 left, 128/mo velocity). Estimated reorder cost: ~$38,400.
                    Shall I generate the purchase orders?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="pb-20">
          <div className="l-etch-dark l-grain px-8 py-16 text-center text-white md:py-24">
            <p className="l-eyebrow relative" style={{ color: "rgba(255,255,255,0.5)" }}>
              Live demo
            </p>
            <h2 className="l-display relative mx-auto mt-6 max-w-2xl text-3xl md:text-[44px]">
              See AtlasOS running with a full company inside.
            </h2>
            <div className="relative mt-10">
              <Link href="/app" className="l-btn-light">
                Open the live demo <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          className="flex flex-col items-start justify-between gap-4 border-t py-10 text-xs sm:flex-row sm:items-center"
          style={{ borderColor: "var(--l-line)", color: "var(--l-ink-3)" }}
        >
          <span className="l-display text-base" style={{ color: "var(--l-ink)" }}>
            AtlasOS
          </span>
          <span>© 2026 AtlasOS — The AI business operating system.</span>
        </footer>
      </div>
    </div>
  );
}
