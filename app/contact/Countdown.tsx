"use client";

import { useEffect, useState } from "react";

/**
 * "CONTINUE? N": N counts 9 → 0 once a second and loops back to 9.
 * The digit blinks in sync with the tick: it is re-keyed on every tick, so its
 * 1s steps(1) blink restarts with each new number. Hidden from screen readers,
 * and a static 9 under prefers-reduced-motion.
 */
export default function Countdown({ className }: { className?: string }) {
  const [n, setN] = useState(9);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setAnimate(!query.matches);
      setN(9);
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!animate) return;
    const id = window.setInterval(() => setN((prev) => (prev === 0 ? 9 : prev - 1)), 1000);
    return () => window.clearInterval(id);
  }, [animate]);

  return (
    <span
      key={n}
      className={[className, animate && "blink"].filter(Boolean).join(" ")}
      aria-hidden="true"
      data-testid="countdown"
    >
      {n}
    </span>
  );
}
