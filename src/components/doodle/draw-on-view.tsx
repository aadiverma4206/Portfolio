"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/** A single hand-drawn stroke that inks itself in when scrolled into view. */
export function DrawOnView({
  d,
  viewBox,
  className,
  strokeWidth = 3,
  delay = 0,
}: {
  d: string;
  viewBox: string;
  className?: string;
  strokeWidth?: number;
  delay?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (seen || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [seen]);
  return (
    <svg ref={ref} viewBox={viewBox} className={className} aria-hidden fill="none" preserveAspectRatio="none">
      <path
        d={d}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        filter="url(#wobble)"
        pathLength={1}
        className={seen ? "draw" : undefined}
        style={{ strokeDasharray: 1, strokeDashoffset: seen ? undefined : 1, "--delay": `${delay}ms`, "--dur": "900ms" } as CSSProperties}
      />
    </svg>
  );
}
