import type { CSSProperties } from "react";

const ARROWS = {
  "down-right": "M8 8 C 40 6 70 22 82 58 M70 50 L83 60 L88 44",
  "down-left": "M88 8 C 56 6 26 22 14 58 M26 50 L13 60 L8 44",
  down: "M30 4 C 10 30 50 44 34 82 M24 70 L34 84 L44 70",
  right: "M4 40 C 30 18 60 58 90 34 M78 26 L91 34 L80 46",
  left: "M92 40 C 66 18 36 58 6 34 M18 26 L5 34 L16 46",
} as const;

/** A handwritten note with a doodled arrow that inks itself in. */
export function Annotation({
  children,
  arrow,
  className,
  delay = 0,
  arrowClassName = "h-14 w-14",
  rotate = -4,
  arrowFirst = false,
}: {
  children: React.ReactNode;
  arrow?: keyof typeof ARROWS;
  className?: string;
  delay?: number;
  arrowClassName?: string;
  rotate?: number;
  arrowFirst?: boolean;
}) {
  const svg = arrow && (
    <svg viewBox="0 0 96 96" className={`${arrowClassName} shrink-0 text-ink`} aria-hidden fill="none">
      <path
        d={ARROWS[arrow]}
        stroke="currentColor"
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#wobble)"
        pathLength={1}
        className="draw"
        style={{ "--delay": `${delay + 250}ms`, "--dur": "700ms" } as CSSProperties}
      />
    </svg>
  );
  return (
    <div
      className={`pointer-events-none flex select-none items-start gap-1 ${className ?? ""}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {arrowFirst && svg}
      <span className="font-hand fade-in whitespace-nowrap text-[26px] leading-none text-ink-2" style={{ "--delay": `${delay}ms` } as CSSProperties}>
        {children}
      </span>
      {!arrowFirst && svg}
    </div>
  );
}
