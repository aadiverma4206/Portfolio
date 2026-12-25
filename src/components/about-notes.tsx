"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { Doodle as DoodleName, EducationItem } from "@/content/site";
import { Doodle } from "@/components/doodle/doodle";
import { DrawOnView } from "@/components/doodle/draw-on-view";

/* ------------------------------------------------------------------ */
/* Education: a page torn from a ruled notebook, with certificates     */
/* stamped on loose cards beside it.                                   */
/* ------------------------------------------------------------------ */

const RULE = 56; // px between notebook lines

export function EducationNotebook({ education }: { education: readonly EducationItem[] }) {
  const degrees = education.filter((e) => e.kind === "degree");
  const certs = education.filter((e) => e.kind === "cert");

  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
      {/* Notebook page */}
      <div
        className="relative overflow-hidden rounded-[6px_22px_22px_6px] bg-[#FBFAF6] pb-10 pl-14 pr-5 pt-14 shadow-[0_1px_0_rgba(0,0,0,.05),0_18px_40px_-24px_rgba(0,0,0,.25)] sm:pl-20 sm:pr-7 md:pl-28 md:pr-10"
        style={{
          rotate: "-0.6deg",
          backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${RULE - 1}px, rgba(43,59,230,.16) ${RULE - 1}px, rgba(43,59,230,.16) ${RULE}px)`,
          backgroundPosition: `0 ${RULE - 14}px`,
        }}
      >
        {/* punched holes + red margin */}
        <div aria-hidden className="absolute bottom-0 left-10 top-0 w-px bg-[#E5322B]/35 sm:left-14 md:left-20" />
        <div aria-hidden className="absolute bottom-0 left-[2.7rem] top-0 w-px bg-[#E5322B]/20 sm:left-[3.7rem] md:left-[5.2rem]" />
        <div aria-hidden className="absolute left-2.5 top-0 flex h-full flex-col justify-around py-10 sm:left-3.5 md:left-5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-4 w-4 rounded-full bg-paper shadow-[inset_0_2px_3px_rgba(0,0,0,.18)] sm:h-5 sm:w-5" />
          ))}
        </div>

        <p className="font-hand absolute right-5 top-4 text-[18px] text-ink-3 sm:right-6 sm:text-[20px] md:right-10">school stuff, neatly filed</p>

        <ol className="relative">
          {degrees.map((d, i) => (
            <NotebookLine key={d.title} index={i}>
              <span className="font-hand mb-1 block text-[20px] leading-none text-cobalt sm:absolute sm:-left-[3.8rem] sm:top-1 sm:mb-0 sm:w-14 sm:text-right sm:text-[22px] md:-left-[4.5rem] md:w-16">
                {d.when.slice(2, 4)}–{d.when.slice(-2)}
              </span>
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="text-[clamp(18px,2vw,26px)] font-medium leading-[1.15] tracking-[-0.02em]">{d.title}</h3>
                  <p className="font-hand mt-1 text-[20px] leading-none text-ink-2 sm:text-[22px]">{d.place}</p>
                </div>
                <span className="relative grid h-12 w-12 shrink-0 place-items-center sm:h-14 sm:w-14">
                  <DrawOnView
                    className="absolute inset-0 h-full w-full text-cobalt"
                    d="M30 4 C 12 3 3 16 5 30 C 7 46 22 54 36 51 C 50 48 56 34 53 21 C 50 9 38 2 24 6"
                    viewBox="0 0 58 58"
                    strokeWidth={2.2}
                    delay={250 + i * 200}
                  />
                  <span className="font-mono text-[12px] tracking-[0.1em]">{d.short}</span>
                </span>
              </div>
            </NotebookLine>
          ))}
          <NotebookLine index={2}>
            <p className="font-hand text-[24px] leading-none text-ink-3">
              + a lot of self-taught evenings, docs and side projects
              <Doodle name="spark" className="ml-2 inline-block h-6 w-6 align-[-4px] text-cobalt" strokeWidth={2.4} />
            </p>
          </NotebookLine>
        </ol>
      </div>

      {/* Loose certificate cards */}
      <div className="flex flex-col gap-8 lg:pt-6">
        {certs.map((c, i) => (
          <CertificateCard key={c.title} title={c.title} place={c.place} when={c.when} short={c.short} index={i} />
        ))}
      </div>
    </div>
  );
}

function NotebookLine({ children, index }: { children: ReactNode; index: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.li
      initial={reduce ? { opacity: 0 } : { opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1], delay: index * 0.12 }}
      className="relative list-none pb-[50px]"
      style={{ minHeight: RULE * 2 }}
    >
      {children}
    </motion.li>
  );
}

/** Scalloped rosette, like an embossed seal. */
function sealPath(points = 22, outer = 46, inner = 41) {
  const d: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (i / (points * 2)) * Math.PI * 2;
    d.push(`${i ? "L" : "M"}${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`);
  }
  return d.join(" ") + " Z";
}
export const SEAL = sealPath();

function CertificateCard({ title, place, when, short, index }: { title: string; place: string; when: string; short: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const tilt = index % 2 ? 2.2 : -1.6;

  return (
    <motion.div
      ref={ref}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, rotate: tilt * 2 }}
      animate={inView ? { opacity: 1, y: 0, rotate: tilt } : undefined}
      whileHover={reduce ? undefined : { rotate: 0, y: -4 }}
      transition={{ type: "spring", duration: 0.6, bounce: 0.2, delay: inView ? 0.1 + index * 0.15 : 0 }}
      className="relative rounded-[18px] border border-ink/10 bg-[#FBFAF6] p-5 pr-24 shadow-[0_1px_0_rgba(0,0,0,.04),0_14px_30px_-20px_rgba(0,0,0,.3)] sm:p-6 sm:pr-28"
    >
      {/* inner frame, like a printed certificate */}
      <div aria-hidden className="pointer-events-none absolute inset-2 rounded-[12px] border border-dashed border-ink/15" />
      <p className="font-mono text-[10px] tracking-[0.22em] text-ink-3 sm:tracking-[0.25em]">CERTIFICATE · {when.toUpperCase()}</p>
      <h3 className="mt-2 text-[17px] font-medium leading-snug tracking-[-0.01em] sm:text-[19px]">{title}</h3>
      <p className="font-hand mt-1 text-[19px] leading-none text-ink-2 sm:text-[21px]">{place}</p>

      {/* the stamp lands with a little thud */}
      <motion.svg
        viewBox="0 0 100 100"
        aria-hidden
        className="absolute right-3.5 top-1/2 h-16 w-16 -translate-y-1/2 text-cobalt sm:right-5 sm:h-20 sm:w-20"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.35, rotate: -24 }}
        animate={inView ? { opacity: 0.9, scale: 1, rotate: index % 2 ? 10 : -8 } : undefined}
        transition={{ type: "spring", duration: 0.45, bounce: 0.35, delay: 0.45 + index * 0.18 }}
      >
        <g filter="url(#wobble)">
          <path d={SEAL} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={2} />
          <circle cx="50" cy="50" r="31" fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="3 3" />
          <text x="50" y="56" textAnchor="middle" fontSize="17" fontFamily="var(--font-geist-mono)" fontWeight="600" fill="currentColor" letterSpacing="1">
            {short}
          </text>
        </g>
      </motion.svg>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Beliefs: sticky notes taped to the wall.                            */
/* ------------------------------------------------------------------ */

type Belief = { doodle: DoodleName; title: string; body: string };
const NOTE_TONES = ["#F7E2A6", "#DCE3FF", "#FFD3C4"];
const NOTE_TILT = [-3, 2, -1.5];

export function BeliefNotes({ beliefs }: { beliefs: readonly Belief[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="grid gap-10 md:grid-cols-3 md:gap-8">
      {beliefs.map((b, i) => {
        const tilt = NOTE_TILT[i % NOTE_TILT.length];
        return (
          <motion.div
            key={b.title}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -28, rotate: tilt * 2.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: tilt }}
            whileHover={reduce ? undefined : { rotate: 0, y: -6, scale: 1.02 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ type: "spring", duration: 0.7, bounce: 0.3, delay: 0.08 + i * 0.13 + (i === 1 ? 0.03 : 0) }}
          className="relative mx-auto min-h-[280px] w-full max-w-[340px] p-6 pt-10 sm:aspect-square sm:p-8 sm:pt-12 md:aspect-auto md:min-h-[290px] md:p-6 md:pt-10 lg:aspect-square lg:p-8 lg:pt-12"
          style={{
            background: NOTE_TONES[i % NOTE_TONES.length],
            boxShadow: "0 1px 0 rgba(0,0,0,.04), 8px 22px 26px -18px rgba(0,0,0,.35)",
            borderBottomRightRadius: "18px 6px",
          }}
        >
          {/* washi tape */}
          <span
            aria-hidden
            className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 bg-white/55 backdrop-blur-[1px]"
            style={{
              rotate: `${i % 2 ? 4 : -5}deg`,
              clipPath: "polygon(3% 0, 97% 4%, 100% 30%, 97% 55%, 100% 100%, 2% 96%, 0 70%, 3% 45%, 0 15%)",
              boxShadow: "inset 0 0 0 1px rgba(0,0,0,.04)",
            }}
          />
          <Doodle name={b.doodle} className="h-12 w-12 text-ink lg:h-14 lg:w-14" strokeWidth={2.6} boil />
          <h3 className="font-hand mt-4 text-[28px] leading-[0.95] text-ink lg:mt-5 lg:text-[34px]">{b.title}</h3>
          <p className="mt-2.5 text-[15px] leading-relaxed text-ink-2 lg:mt-3 lg:text-[16px]">{b.body}</p>
          <span className="font-mono absolute bottom-5 right-6 text-[11px] tracking-[0.2em] text-ink/35">0{i + 1}</span>
        </motion.div>
        );
      })}
    </div>
  );
}
