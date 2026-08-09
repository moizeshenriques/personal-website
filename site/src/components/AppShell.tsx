"use client";

import { useState, useEffect, type ReactNode } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import TerminalOverlay from "@/components/TerminalOverlay";
import MatrixRain from "@/components/MatrixRain";
import CursorGlow from "@/components/CursorGlow";

export default function AppShell({ children }: { children: ReactNode }) {
  const [termOpen, setTermOpen] = useState(false);

  // Global hotkey: ` or ~ toggles the terminal overlay.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (termOpen && e.target instanceof HTMLInputElement) return;
      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setTermOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [termOpen]);

  return (
    <LanguageProvider>
      {/* Digital rain sits behind every page except while the terminal is open */}
      {!termOpen && <MatrixRain />}
      <CursorGlow />
      <Nav onOpenTerminal={() => setTermOpen(true)} />

      <main className="relative z-[1] mx-auto w-full max-w-3xl px-6 pb-8 pt-14 md:pt-20">
        {children}
        <Footer />
      </main>

      {termOpen && <TerminalOverlay onClose={() => setTermOpen(false)} />}
    </LanguageProvider>
  );
}
