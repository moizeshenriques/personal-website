"use client";

import { useEffect, useRef } from "react";

/**
 * A soft mint glow that trails the pointer with a little lag, brightening and
 * growing while the cursor moves and fading back down when it rests. Skipped on
 * touch/coarse pointers and under prefers-reduced-motion.
 */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current; // non-null local so narrowing survives into closures

    const fine = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;
    let scale = 0.6;
    let targetScale = 0.6;
    let lastMove = 0;
    let raf = 0;

    function onMove(e: MouseEvent) {
      tx = e.clientX;
      ty = e.clientY;
      targetScale = 1;
      lastMove = performance.now();
      el.classList.add("cursor-glow--active");
    }

    function tick() {
      raf = requestAnimationFrame(tick);
      // Ease position toward the pointer for a trailing feel
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;

      if (performance.now() - lastMove > 130) {
        targetScale = 0.6;
        el.classList.remove("cursor-glow--active");
      }
      scale += (targetScale - scale) * 0.12;

      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${scale})`;
    }

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
