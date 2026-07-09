"use client";

import { useCallback, useEffect, useState } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { CommandPalette } from "./CommandPalette";
import { AIAssistant } from "@/components/ai/AIAssistant";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const openCommandPalette = useCallback(() => setCmdOpen(true), []);
  const openMobileNav = useCallback(() => setMobileNavOpen(true), []);
  const closeMobileNav = useCallback(() => setMobileNavOpen(false), []);

  return (
    <LazyMotion features={domAnimation}>
      <div className="flex h-screen overflow-hidden bg-bg">
        <Sidebar mobileOpen={mobileNavOpen} onMobileClose={closeMobileNav} />

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Header
            onCommandPalette={openCommandPalette}
            onMobileMenu={openMobileNav}
          />
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>

        <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
        <AIAssistant />
      </div>
    </LazyMotion>
  );
}
