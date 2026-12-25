"use client";

import { useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { Job } from "@/content/site";
import { Doodle } from "@/components/doodle/doodle";
import { DrawOnView } from "@/components/doodle/draw-on-view";

export function ExperienceSection({ jobs }: { jobs: Job[] }) {
  return (
    <section id="experience" className="overflow-x-clip px-5 py-32 md:px-8">
      <div className="mx-auto max-w-[1080px]">
        <div className="flex flex-col items-center text-center">
          <Doodle name="spark" className="h-12 w-12 text-ink" boil />
          <h2 className="mt-4 text-[clamp(36px,4.6vw,64px)] font-medium leading-[0.95] tracking-[-0.04em]">Recent experience</h2>
          <p className="font-hand mt-2 text-[26px] text-cobalt">little big steps</p>
        </div>

        <ol className="mt-20 flex flex-col gap-24 md:gap-28">
          {jobs.map((job, i) => (
            <JobRow key={job.company} job={job} flip={i % 2 === 1} />
          ))}
        </ol>

        <div className="mt-24 flex justify-center">
          <DrawOnView className="h-10 w-64 text-ink/30" d="M2 20 C 30 4 50 36 80 20 S 130 4 160 20 S 210 36 238 18" viewBox="0 0 240 40" strokeWidth={2} />
        </div>
      </div>
    </section>
  );
}

/* Resting and fanned-out poses for the three polaroids. */
const STACKED = [
  { x: 0, y: 0, r: -3 },
  { x: 6, y: -4, r: 2 },
  { x: 12, y: -8, r: 6 },
];
const FANNED = [
  { x: -150, y: 8, r: -11 },
  { x: -10, y: -14, r: -2 },
  { x: 130, y: 6, r: 9 },
];
const SPREAD = [
  { x: -176, y: 0, r: -14 },
  { x: -10, y: -24, r: 0 },
  { x: 156, y: -2, r: 12 },
];

function JobRow({ job, flip }: { job: Job; flip: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  const poses = !inView ? STACKED : hover ? SPREAD : FANNED;

  return (
    <li
      ref={ref}
      className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${flip ? "md:[&>*:first-child]:order-2" : ""}`}
    >
      {/* Ticket */}
      <div
        className="relative mx-auto aspect-[16/10.5] w-full max-w-[460px] overflow-hidden rounded-[var(--radius-card)] p-6"
        style={{ background: job.tone, color: job.ink, transform: `rotate(${flip ? 1.5 : -1.5}deg)` }}
      >
        <p className="text-[15px] font-medium">{job.role}</p>
        <p className="text-[15px] opacity-75">@ {job.company}</p>
        <Doodle name={job.doodle} className="absolute -bottom-6 -right-4 h-[78%] w-[78%] opacity-25" stroke="currentColor" strokeWidth={2.4} />
        <span className="absolute bottom-5 left-6 max-w-[calc(100%-3rem)] truncate rounded-full bg-black/15 px-3 py-1 text-[13px] backdrop-blur-sm">
          {job.when}
          {job.where ? ` · ${job.where}` : ""}
        </span>
        {/* perforation */}
        <span aria-hidden className="absolute -left-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-paper" />
        <span aria-hidden className="absolute -right-3 top-1/2 h-6 w-6 -translate-y-1/2 rounded-full bg-paper" />
      </div>

      {/* Story + polaroids */}
      <div className="flex flex-col items-center md:items-start">
        <p className="max-w-[40ch] text-center text-[17px] leading-relaxed text-ink-2 md:text-left">{job.blurb}</p>
        <ul className="mt-4 flex max-w-[44ch] flex-wrap justify-center gap-1.5 md:justify-start">
          {job.tags.map((t) => (
            <li key={t} className="rounded-full border border-ink/10 px-2.5 py-1 text-[12px] text-ink-2">
              {t}
            </li>
          ))}
        </ul>
        <div
          className="relative mt-10 h-[150px] w-full max-w-[440px] origin-center scale-[0.6] min-[390px]:h-[170px] min-[390px]:scale-[0.72] sm:h-[200px] sm:scale-[0.9] md:h-[170px] md:scale-[0.68] lg:h-[200px] lg:scale-[0.88] xl:h-[210px] xl:scale-100"
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
          onPointerLeave={() => setHover(false)}
        >
          {job.polaroids.map((p, i) => {
            const pose = poses[i % poses.length];
            const fanned = FANNED[i % FANNED.length];
            return (
              <motion.figure
                key={p.caption}
                initial={false}
                animate={reduce ? { x: fanned.x, y: fanned.y, rotate: fanned.r } : { x: pose.x, y: pose.y, rotate: pose.r }}
                transition={{ type: "spring", duration: 0.7, bounce: 0.28, delay: inView && !hover ? ([0.06, 0, 0.1][i] ?? 0) : 0 }}
                className="absolute left-1/2 top-0 -ml-[78px] w-[156px] rounded-[6px] bg-white p-2 pb-0 shadow-[0_14px_30px_-14px_rgba(17,17,17,.45)]"
                style={{ zIndex: i === 1 ? 3 : i }}
              >
                <div className="grid aspect-square place-items-center rounded-[3px]" style={{ background: p.tone }}>
                  <Doodle name={p.doodle} className="h-[62%] w-[62%] text-ink" strokeWidth={2.6} />
                </div>
                <figcaption className="font-hand py-1.5 text-center text-[19px] leading-none text-ink-2">{p.caption}</figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </li>
  );
}
