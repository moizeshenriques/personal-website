import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Nav from "./components/Nav";
import ScrollToTop from "./components/ScrollToTop";
import TerminalOverlay from "./components/TerminalOverlay";
import MatrixRain from "./components/MatrixRain";
import CursorGlow from "./components/CursorGlow";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";

export default function App() {
  const [termOpen, setTermOpen] = useState(false);

  // Global hotkey: ` or ~ toggles terminal.
  // When the terminal is open its own onKeyDown handles Escape and Ctrl+L;
  // we only intercept ` / ~ here so it can be toggled from outside.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Don't hijack the key when typing inside the terminal input
      if (
        termOpen &&
        e.target instanceof HTMLInputElement
      )
        return;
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
      <ScrollToTop />
      {/* Digital rain sits behind every page except while the terminal is open */}
      {!termOpen && <MatrixRain />}
      <CursorGlow />
      <Nav onOpenTerminal={() => setTermOpen(true)} />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
        </Routes>
      </main>

      <TerminalOverlay open={termOpen} onClose={() => setTermOpen(false)} />
    </LanguageProvider>
  );
}
