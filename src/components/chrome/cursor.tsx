"use client";

import { useEffect, useState } from "react";
import { useMedia } from "@/lib/use-media";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * A small ink dot that trails the native cursor (which stays visible).
 * Over anything with data-cursor="label" it grows into a label pill.
 * Only for fine pointers, never under reduced motion.
 */
export function Cursor() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const enabled = fine && !reduce;
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      setLabel(t?.dataset.cursor ?? null);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[70]"
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full bg-cobalt text-paper transition-[width,height,opacity] duration-200 ease-[var(--ease-out)] ${
          label ? "flex h-9 items-center px-3.5 text-[13px] font-medium" : "h-2.5 w-2.5 opacity-80"
        }`}
        style={label ? { transform: "translate(14px, 14px)" } : undefined}
      >
        {label && <span className="swap-enter whitespace-nowrap">{label}</span>}
      </div>
    </motion.div>
  );
}
