"use client";

import { useEffect, useRef } from "react";

/**
 * Shared SVG filters that make vector lines look hand-inked.
 *  - #wobble : static roughness, for things that should sit still.
 *  - #boil   : the same roughness, re-seeded ~8 times a second while
 *              the tab is visible. That is the "line boil" from
 *              hand-drawn animation. Disabled under reduced motion.
 */
export function InkFilters() {
  const boil = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seed = 1;
    let id: number | undefined;
    const start = () => {
      stop();
      if (reduce.matches || document.hidden) return;
      id = window.setInterval(() => {
        seed = (seed % 3) + 1;
        boil.current?.setAttribute("seed", String(seed * 7));
      }, 130);
    };
    const stop = () => id !== undefined && window.clearInterval(id);
    start();
    document.addEventListener("visibilitychange", start);
    reduce.addEventListener("change", start);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", start);
      reduce.removeEventListener("change", start);
    };
  }, []);

  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <filter id="wobble" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="boil" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence ref={boil} type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
