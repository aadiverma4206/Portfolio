"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { StackGroup } from "@/content/site";
import { Doodle } from "@/components/doodle/doodle";

/** Hand-drawn box outline, stretched to fit whatever card it sits behind. */
export const BOX = "M6 8 C 120 3 260 5 394 7 C 397 70 396 150 393 213 C 260 217 130 216 7 212 C 3 150 4 70 6 8 Z";

export function StackSection({ stack }: { stack: StackGroup[] }) {
  return (
    <section id="stack" className="px-5 py-32 md:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-center text-center">
          <Doodle name="laptop" className="h-12 w-12 text-ink" boil />
          <h2 className="mt-4 text-[clamp(36px,4.6vw,64px)] font-medium leading-[0.95] tracking-[-0.04em]">Tech stack</h2>
          <p className="font-hand mt-2 text-[26px] text-cobalt">what&apos;s in my toolbox</p>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stack.map((group, i) => (
            <Group key={group.label} group={group} index={i} wide={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Group({ group, index, wide }: { group: StackGroup; index: number; wide: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const tilt = ((index * 53) % 5) - 2;

  return (
    <div
      ref={ref}
      className={`relative p-7 md:p-8 ${wide ? "lg:col-span-2" : ""} ${group.exploring ? "text-cobalt" : "text-ink"}`}
    >
      {/* Wobbly outline: solid for daily tools, dashed for things I'm still learning. */}
      <svg aria-hidden viewBox="0 0 400 220" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
        <path
          d={BOX}
          fill={group.exploring ? "var(--cobalt-wash)" : "var(--paper-2)"}
          fillOpacity={group.exploring ? 0.45 : 0.7}
          stroke="currentColor"
          strokeOpacity={group.exploring ? 0.9 : 0.35}
          strokeWidth={1.6}
          strokeDasharray={group.exploring ? "7 7" : undefined}
          vectorEffect="non-scaling-stroke"
          filter="url(#wobble)"
        />
      </svg>

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-ink-3 uppercase">{group.label}</p>
          <p className="font-hand mt-1 text-[24px] leading-none">{group.note}</p>
        </div>
        <Doodle name={group.doodle} className="h-10 w-10 shrink-0 opacity-80" strokeWidth={2.6} boil={group.exploring} />
      </div>

      <ul className="relative mt-6 flex flex-wrap gap-2.5">
        {group.items.map((item, j) => (
          <motion.li
            key={item}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 }}
            animate={
              inView
                ? {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: reduce
                      ? { duration: 0.3, delay: 0.05 * index }
                      : { type: "spring", duration: 0.5, bounce: 0.25, delay: 0.06 * index + 0.035 * j + (j % 3) * 0.012 },
                  }
                : undefined
            }
            whileHover={reduce ? undefined : { y: -3 }}
            transition={{ type: "spring", duration: 0.3, bounce: 0.3 }}
            className={`rounded-full border px-3.5 py-1.5 text-[15px] ${
              group.exploring ? "border-dashed border-cobalt/60 bg-paper/70 text-cobalt" : "border-ink/12 bg-paper text-ink"
            }`}
            style={{ rotate: `${(((j + index) * 37) % 7) - 3 + tilt * 0.3}deg` }}
          >
            {item}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
