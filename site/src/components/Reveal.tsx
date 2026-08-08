import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Element to render as (div, li, h2, dl, ul, …). Defaults to div. */
  as?: ElementType;
  /** Stagger delay in ms applied to the reveal transition. */
  delay?: number;
  className?: string;
  style?: CSSProperties;
};

const prefersReduced = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Fades + rises its children into view the first time they enter the viewport.
 * On load, anything already on screen animates in immediately, so it doubles
 * as a gentle entrance. Honors prefers-reduced-motion by showing instantly.
 */
export default function Reveal({
  as = "div",
  children,
  delay = 0,
  className = "",
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Cast keeps the polymorphic `as` prop simple while still forwarding the ref.
  const Tag = as as ElementType;

  return (
    <Tag
      ref={ref}
      className={`reveal${shown ? " reveal-in" : ""}${className ? " " + className : ""}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
