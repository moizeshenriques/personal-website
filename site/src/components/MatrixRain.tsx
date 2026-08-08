import { useEffect, useRef } from "react";

/**
 * Subtle Matrix-style "digital rain" for the home page background.
 * Canvas-based, mint-tinted to match the theme, throttled for a terminal-ish
 * cadence, and paused when the tab is hidden. Honors prefers-reduced-motion by
 * staying blank.
 */
export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Non-null locals so control-flow narrowing survives into the closures below
    const cv = canvas;
    const g = ctx;

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return; // leave the canvas blank

    const glyphs =
      "01<>[]{}()/\\|=+-*!?$#@%&;:_abcdefghijklmnopqrstuvwxyz0123456789".split("");
    const fontSize = 14;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      cv.width = Math.floor(width * dpr);
      cv.height = Math.floor(height * dpr);
      cv.style.width = `${width}px`;
      cv.style.height = `${height}px`;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.font = `${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
      g.textBaseline = "top";
      columns = Math.ceil(width / fontSize);
      // Start each column at a random height above the fold for a staggered rain
      drops = Array.from({ length: columns }, () => Math.random() * -60);
    }

    resize();

    let raf = 0;
    let last = 0;
    const stepMs = 55; // ~18fps: gives the rain a deliberate, terminal feel

    function draw(t: number) {
      raf = requestAnimationFrame(draw);
      if (t - last < stepMs) return;
      last = t;

      // Translucent paper fill fades the previous frame, leaving a soft trail
      g.fillStyle = "rgba(12, 26, 46, 0.14)";
      g.fillRect(0, 0, width, height);

      for (let i = 0; i < columns; i++) {
        const ch = glyphs[(Math.random() * glyphs.length) | 0];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Occasional bright "head" leading each stream
        g.fillStyle =
          Math.random() > 0.975
            ? "rgba(198, 255, 224, 0.95)"
            : "rgba(122, 214, 170, 0.8)";
        g.fillText(ch, x, y);

        if (y > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    function onVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        last = 0;
        raf = requestAnimationFrame(draw);
      }
    }

    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="matrix-bg" aria-hidden="true" />;
}
