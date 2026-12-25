"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const [cursor, setCursor] = useState<{ text: string | null; path: string }>({ text: null, path: pathname });
  const label = cursor.path === pathname ? cursor.text : null;
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as Element | null)?.closest?.<HTMLElement>("[data-cursor]");
      setCursor({ text: t?.dataset.cursor ?? null, path: pathname });
    };
    const leave = () => {
      setCursor({ text: null, path: pathname });
      x.set(-100);
      y.set(-100);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, [enabled, pathname, x, y]);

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
