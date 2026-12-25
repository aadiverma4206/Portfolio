import type { CSSProperties } from "react";
import type { Doodle as DoodleName } from "@/content/site";

/** Hand-drawn doodles, authored on a 100×100 grid. `f` marks filled shapes. */
export const DOODLES: Record<DoodleName, { d: string; f?: boolean }[]> = {
  plane: [
    { d: "M14 50 L86 20 L63 82 L47 58 Z" },
    { d: "M86 20 L47 58 L44 76 L55 65" },
    { d: "M9 77 C 18 86 26 70 36 79" },
  ],
  phone: [
    { d: "M33 12 H67 Q76 12 76 21 V79 Q76 88 67 88 H33 Q24 88 24 79 V21 Q24 12 33 12 Z" },
    { d: "M44 19 H56" },
    { d: "M33 34 H66 M33 43 H55" },
    { d: "M36 56 Q50 70 64 56" },
    { d: "M46 80 H54" },
  ],
  chart: [
    { d: "M17 16 V83 H87" },
    { d: "M31 83 V62 M45 83 V48 M59 83 V56 M73 83 V32" },
    { d: "M25 50 L40 36 L55 44 L77 20 M68 19 L78 19 L78 29" },
  ],
  leaf: [
    { d: "M33 62 H67 L62 86 H38 Z" },
    { d: "M50 62 C 50 48 51 39 50 28" },
    { d: "M50 46 C 37 46 29 37 30 26 C 43 26 50 34 50 46 Z" },
    { d: "M50 37 C 61 37 70 29 70 18 C 58 18 50 26 50 37 Z" },
  ],
  spark: [
    { d: "M50 12 V30 M50 70 V88 M12 50 H30 M70 50 H88" },
    { d: "M24 24 L36 36 M64 64 L76 76 M76 24 L64 36 M36 64 L24 76" },
    { d: "M50 40 A10 10 0 1 1 49.9 40 Z", f: true },
  ],
  cup: [
    { d: "M27 40 H69 V60 Q69 82 48 82 Q27 82 27 60 Z" },
    { d: "M69 45 C 82 44 82 62 68 62" },
    { d: "M20 88 H76" },
    { d: "M40 32 C 35 25 45 21 40 13 M53 32 C 48 25 58 21 53 13" },
  ],
  laptop: [
    { d: "M23 22 H77 V60 H23 Z" },
    { d: "M12 66 H88 L81 78 H19 Z" },
    { d: "M39 38 V41 M61 38 V41" },
    { d: "M42 48 Q50 54 58 48" },
  ],
  pencil: [
    { d: "M25 75 L69 31 L80 42 L36 86 Z" },
    { d: "M25 75 L18 93 L36 86" },
    { d: "M63 37 L74 48" },
    { d: "M10 22 Q 20 12 30 22 T 50 22" },
  ],
};

export function Doodle({
  name,
  className,
  stroke = "currentColor",
  strokeWidth = 3.2,
  draw = false,
  delay = 0,
  boil = false,
  style,
}: {
  name: DoodleName;
  className?: string;
  stroke?: string;
  strokeWidth?: number;
  draw?: boolean;
  delay?: number;
  boil?: boolean;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden fill="none">
      <g
        filter={boil ? "url(#boil)" : "url(#wobble)"}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {DOODLES[name].map((p, i) => (
          <path
            key={i}
            d={p.d}
            fill={p.f ? stroke : "none"}
            pathLength={1}
            className={draw ? "draw" : undefined}
            style={draw ? ({ "--delay": `${delay + i * 140}ms`, "--dur": "700ms" } as CSSProperties) : undefined}
          />
        ))}
      </g>
    </svg>
  );
}
