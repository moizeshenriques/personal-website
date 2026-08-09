"use client";

import { useEffect, useRef, useState } from "react";

type TypewriterProps = {
  text: string;
  /** Milliseconds per character. */
  speed?: number;
  /** Delay before typing begins, in ms. */
  startDelay?: number;
  className?: string;
  showCursor?: boolean;
  onDone?: () => void;
};

const prefersReduced = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Types out `text` one character at a time with a trailing block cursor.
 * With reduced motion the full string is shown at once (no typing, no blink).
 */
export default function Typewriter({
  text,
  speed = 55,
  startDelay = 200,
  className,
  showCursor = true,
  onDone,
}: TypewriterProps) {
  // `reduce` must start false so server and client render identically;
  // it is re-evaluated on mount before any typing begins.
  const [reduce, setReduce] = useState(false);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const doneFired = useRef(false);

  useEffect(() => {
    setReduce(prefersReduced());
  }, []);

  // Kick off typing after the initial delay.
  useEffect(() => {
    if (reduce) return;
    const t = window.setTimeout(() => setStarted(true), startDelay);
    return () => window.clearTimeout(t);
  }, [reduce, startDelay]);

  // Advance one character at a time.
  useEffect(() => {
    if (reduce || !started || count >= text.length) return;
    const t = window.setTimeout(() => setCount((c) => c + 1), speed);
    return () => window.clearTimeout(t);
  }, [reduce, started, count, text.length, speed]);

  const done = reduce || count >= text.length;

  // Fire onDone exactly once.
  useEffect(() => {
    if (done && !doneFired.current) {
      doneFired.current = true;
      onDone?.();
    }
  }, [done, onDone]);

  const visible = reduce ? text : text.slice(0, count);

  return (
    <span className={className}>
      {visible}
      {showCursor && (
        <span
          className={`tw-cursor${done ? " tw-cursor--idle" : ""}`}
          aria-hidden="true"
        >
          ▮
        </span>
      )}
    </span>
  );
}
