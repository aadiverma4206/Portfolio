"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef } from "react";
import type { EducationItem, Job } from "@/content/site";
import { Doodle } from "@/components/doodle/doodle";
import { DrawOnView } from "@/components/doodle/draw-on-view";
import { SEAL } from "@/components/about-notes";
import { BOX } from "@/components/stack-section";
import { useSound } from "@/components/providers/sound";

const RULE = 44;

export function FooterShowcase({
  jobs,
  education,
}: {
  jobs: Job[];
  education: readonly EducationItem[];
}) {
  const degrees = education.filter((e) => e.kind === "degree");
  const certs = education.filter((e) => e.kind === "cert");
  const reduce = useReducedMotion() ?? false;
  const { play } = useSound();
  const eduRef = useRef<HTMLDivElement>(null);
  const eduInView = useInView(eduRef, { once: true, margin: "-12% 0px" });
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradTan = `${uid}-scroll-tan`;
  const gradTop = `${uid}-scroll-roll-top`;
  const gradBot = `${uid}-scroll-roll-bot`;
  const gradCream = `${uid}-scroll-cream`;

  return (
    <>
      {/* Where I've worked */}
      <div className="mt-16 w-full max-w-[1040px] border-t border-dashed border-ink/15 pt-14">
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-xs tracking-[0.2em] text-ink-3">(WHERE I&apos;VE WORKED)</p>
          <h3 className="mt-3 text-[clamp(28px,3.6vw,48px)] font-medium leading-[0.95] tracking-[-0.04em]">
            Companies &amp;{" "}
            <span className="relative inline-block">
              teams
              <DrawOnView
                className="absolute -bottom-2 left-0 h-3 w-full text-cobalt"
                d="M2 8 C 40 2 90 10 150 5 S 230 3 238 7"
                viewBox="0 0 240 12"
              />
            </span>
          </h3>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job, i) => {
            const tilt = i === 0 ? -1 : i === 1 ? 0.8 : -0.6;
            return (
              <motion.li
                key={job.company}
                initial={{ opacity: 0, y: 18, rotate: tilt * 1.8 }}
                whileInView={{ opacity: 1, y: 0, rotate: tilt }}
                whileHover={reduce ? undefined : { y: -4, rotate: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={
                  reduce
                    ? { duration: 0.25, delay: i * 0.04 }
                    : { type: "spring", duration: 0.6, bounce: 0.24, delay: i * 0.08 }
                }
                onPointerEnter={(e) => e.pointerType === "mouse" && play("tick")}
                className="relative flex flex-col justify-between p-5 sm:p-6"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 400 220"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full text-ink"
                >
                  <path
                    d={BOX}
                    fill="var(--paper-2)"
                    fillOpacity={0.72}
                    stroke="currentColor"
                    strokeOpacity={0.28}
                    strokeWidth={1.6}
                    vectorEffect="non-scaling-stroke"
                    filter="url(#wobble)"
                  />
                </svg>

                <div className="relative">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-ink-3">
                      {job.when}
                      {job.where ? ` · ${job.where}` : ""}
                    </p>
                    <Doodle name={job.doodle} className="h-7 w-7 shrink-0 text-ink/55" strokeWidth={2.4} />
                  </div>
                  <h4 className="mt-2.5 text-[17px] font-medium leading-snug tracking-[-0.01em] text-ink">
                    {job.company}
                  </h4>
                  <p className="font-hand mt-0.5 text-[23px] leading-none text-cobalt">{job.role}</p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-ink-2">{job.blurb}</p>
                </div>

                <p className="relative mt-4 font-mono text-[11px] text-ink-3">{job.tags.slice(0, 4).join(" · ")}</p>
              </motion.li>
            );
          })}
        </ul>
      </div>

      {/* Certifications (left) & Education (right) */}
      <div ref={eduRef} className="mt-16 w-full max-w-[1040px] border-t border-dashed border-ink/15 pt-14">
        <div className="flex flex-col items-center text-center">
          <Doodle name="pencil" className="h-10 w-10 text-ink" boil />
          <p className="mt-3 font-mono text-xs tracking-[0.2em] text-ink-3">(CERTIFICATIONS &amp; EDUCATION)</p>
          <h3 className="mt-2 text-[clamp(28px,3.6vw,48px)] font-medium leading-[0.95] tracking-[-0.04em]">
            Credentials &amp;{" "}
            <span className="relative inline-block">
              degrees
              <DrawOnView
                className="absolute -bottom-2 left-0 h-3 w-full text-cobalt"
                d="M2 8 C 40 2 90 10 150 5 S 230 3 238 7"
                viewBox="0 0 240 12"
              />
            </span>
          </h3>
          <p className="font-hand mt-2 text-[24px] text-cobalt">stamps, milestones &amp; homework</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-[580px] grid-cols-1 items-stretch gap-6 text-left lg:max-w-none lg:grid-cols-[1fr_1.12fr]">
          {/* LEFT: Illustrated rolled-parchment scroll certificate card */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -1.4 }}
            animate={eduInView ? { opacity: 1, y: 0, rotate: -0.6 } : undefined}
            whileHover={reduce ? undefined : { rotate: 0, y: -4 }}
            transition={reduce ? { duration: 0.25 } : { type: "spring", duration: 0.65, bounce: 0.22 }}
            className="relative flex flex-col justify-between px-[18.5%] pb-20 pt-20 sm:px-[17.5%] sm:pb-24 sm:pt-24"
            style={{ filter: "drop-shadow(0 18px 24px rgba(43, 24, 10, 0.2))" }}
          >
            {/* Illustrated parchment scroll with 4 cylindrical rolled ends, torn edges, spots & cream center */}
            <svg
              aria-hidden
              viewBox="0 0 400 480"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id={gradTan} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#BA8349" />
                  <stop offset="18%" stopColor="#D39E60" />
                  <stop offset="82%" stopColor="#D39E60" />
                  <stop offset="100%" stopColor="#B88046" />
                </linearGradient>
                <linearGradient id={gradTop} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#DBA86A" />
                  <stop offset="55%" stopColor="#C89254" />
                  <stop offset="100%" stopColor="#8F5C2B" />
                </linearGradient>
                <linearGradient id={gradBot} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#94602E" />
                  <stop offset="45%" stopColor="#C89254" />
                  <stop offset="100%" stopColor="#DBA86A" />
                </linearGradient>
                <radialGradient id={gradCream} cx="50%" cy="48%" r="58%">
                  <stop offset="0%" stopColor="#F3E5C8" />
                  <stop offset="100%" stopColor="#E6D2AF" />
                </radialGradient>
              </defs>

              {/* Main tan parchment body with torn outer left/right edges */}
              <path
                d="M48 58 L352 58 L346 84 L358 102 L340 116 L355 123 L350 156 L358 168 L347 177 L351 220 L359 229 L344 240 L355 248 L349 294 L359 308 L338 321 L353 329 L348 370 L358 384 L346 398 L352 422 L48 422 L54 398 L39 386 L57 372 L43 360 L51 324 L39 312 L54 296 L43 285 L50 240 L37 227 L59 214 L40 203 L51 174 L41 164 L54 148 L45 137 L52 94 L41 80 L54 69 Z"
                fill={`url(#${gradTan})`}
                stroke="#2B180A"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* Dark crease lines from deep tears */}
              <path
                d="M340 116 L324 121 M344 240 L328 244 M338 321 L318 328 M57 372 L70 368 M59 214 L73 210 M54 296 L67 292"
                stroke="#2B180A"
                strokeWidth="1.6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* Generous wavy inner cream parchment face */}
              <path
                d="M72 60 C126 57 162 63 205 60 C250 57 288 63 328 60 C336 88 331 114 336 144 C341 174 333 206 337 240 C340 278 332 312 336 346 C339 376 333 398 328 420 C282 423 242 417 198 420 C154 423 118 417 72 420 C65 394 70 364 65 332 C61 298 69 264 65 228 C62 192 70 158 66 124 C63 98 67 76 72 60 Z"
                fill={`url(#${gradCream})`}
              />

              {/* Top rolled cylinder (slimmer so top header has generous clearance) */}
              <path
                d="M40 14 C130 21 270 21 360 14 L354 58 C268 63 132 63 46 58 Z"
                fill={`url(#${gradTop})`}
                stroke="#2B180A"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              {/* Top-left & top-right curled end caps */}
              <path
                d="M40 14 C25 16 23 30 29 36 C21 41 23 53 31 61 C38 64 49 62 51 52 C53 38 49 18 40 14 Z"
                fill="#9E6A36"
                stroke="#2B180A"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path d="M29 36 L42 37 M31 47 L44 44" stroke="#2B180A" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path
                d="M360 14 C375 16 377 30 371 36 C379 41 377 53 369 61 C362 64 351 62 349 52 C347 38 351 18 360 14 Z"
                fill="#9E6A36"
                stroke="#2B180A"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path d="M371 36 L358 37 M369 47 L356 44" stroke="#2B180A" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              {/* Fold shadows under top roll */}
              <path d="M46 58 L72 69 L53 61 Z" fill="#6F441C" />
              <path d="M354 58 L328 69 L347 61 Z" fill="#6F441C" />

              {/* Bottom rolled cylinder (slimmer so signature & seal have generous clearance) */}
              <path
                d="M46 422 C132 417 268 417 354 422 L360 466 C270 459 130 459 40 466 Z"
                fill={`url(#${gradBot})`}
                stroke="#2B180A"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              {/* Bottom-left & bottom-right curled end caps */}
              <path
                d="M40 466 C25 464 23 450 29 444 C21 439 23 427 31 419 C38 416 49 418 51 428 C53 442 49 462 40 466 Z"
                fill="#9E6A36"
                stroke="#2B180A"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path d="M29 444 L42 443 M31 433 L44 436" stroke="#2B180A" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path
                d="M360 466 C375 464 377 450 371 444 C379 439 377 427 369 419 C362 416 351 418 349 428 C347 442 351 462 360 466 Z"
                fill="#9E6A36"
                stroke="#2B180A"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path d="M371 444 L358 443 M369 433 L356 436" stroke="#2B180A" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              {/* Fold shadows above bottom roll */}
              <path d="M46 422 L72 411 L53 419 Z" fill="#6F441C" />
              <path d="M354 422 L328 411 L347 419 Z" fill="#6F441C" />

              {/* Aged parchment spots & small marks on outer tan rim */}
              <g fill="#9E6A36" opacity="0.6">
                <circle cx="88" cy="36" r="2.4" />
                <circle cx="118" cy="46" r="1.7" />
                <circle cx="292" cy="40" r="2.2" />
                <circle cx="326" cy="48" r="1.8" />
                <circle cx="56" cy="142" r="2" />
                <circle cx="60" cy="272" r="2.3" />
                <circle cx="55" cy="348" r="1.8" />
                <circle cx="344" cy="108" r="2.1" />
                <circle cx="342" cy="204" r="1.9" />
                <circle cx="346" cy="342" r="2.5" />
                <circle cx="339" cy="356" r="1.7" />
                <circle cx="102" cy="442" r="2" />
                <circle cx="272" cy="444" r="2.2" />
                <circle cx="318" cy="436" r="1.8" />
              </g>
            </svg>

            {/* Certificate header */}
            <div className="relative text-center">
              <p className="font-hand text-[13.5px] font-bold tracking-[0.08em] text-[#5B3918] uppercase sm:text-[15px]">Certificate of Achievement</p>
              <p className="font-hand mt-0.5 text-[24px] leading-none font-bold text-cobalt sm:text-[29px]">verified milestones</p>
              <svg viewBox="0 0 220 10" className="mx-auto mt-2 h-2.5 w-32 text-[#2B180A]/35 sm:w-40" fill="none" aria-hidden>
                <path
                  d="M4 5 C 60 2 150 8 216 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  filter="url(#wobble)"
                />
              </svg>
            </div>

            {/* Certification items */}
            <ul className="relative mt-3 space-y-1.5 sm:mt-3.5 sm:space-y-2">
              {certs.map((c, i) => (
                <motion.li
                  key={c.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={eduInView ? { opacity: 1, x: 0 } : undefined}
                  transition={reduce ? { duration: 0.2 } : { duration: 0.42, ease: [0.23, 1, 0.32, 1], delay: 0.14 + i * 0.08 }}
                  onPointerEnter={(e) => e.pointerType === "mouse" && play("tick")}
                  className="group flex items-start gap-2 rounded-lg px-1 py-0.5 transition-colors duration-150 hover:bg-[#D39E60]/25 sm:px-1.5"
                >
                  <svg viewBox="0 0 20 20" className="mt-1.5 h-3.5 w-3.5 shrink-0 text-cobalt" fill="none" aria-hidden>
                    <path
                      d="M4 10.5 L8 14.5 L16 6"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="min-w-0 flex-1">
                    <span className="font-hand inline-block text-[17px] leading-[1.1] font-bold text-[#1F1107] transition-transform duration-150 group-hover:translate-x-0.5 sm:text-[21px] sm:leading-[1.08]">
                      {c.title}
                    </span>
                    <div className="font-hand flex flex-wrap items-center gap-x-1.5 text-[14.5px] leading-[1.1] text-[#5B3918] sm:text-[17.5px]">
                      <span>{c.place}</span>
                      <span>·</span>
                      <span>{c.when}</span>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>

            {/* Signature & stamped ribbon seal */}
            <div className="relative mt-3.5 pt-2.5">
              <div aria-hidden className="mb-2.5 h-px w-full border-t border-dashed border-[#2B180A]/25" />
              <div className="flex items-end justify-between gap-2 sm:gap-3">
                <div className="min-w-0">
                  <p className="font-hand text-[20px] leading-none font-bold text-[#1F1107] sm:text-[23px]">Aditya Kumar</p>
                  <div className="mt-1 h-px w-24 bg-[#2B180A]/35 sm:w-28" />
                  <p className="font-hand mt-1 text-[12px] font-bold tracking-[0.06em] text-[#5B3918] sm:text-[13.5px]">VERIFIED</p>
                </div>

                <motion.div
                  aria-hidden
                  className="relative shrink-0"
                  initial={{ opacity: 0, scale: 1.25, rotate: -20 }}
                  animate={eduInView ? { opacity: 0.95, scale: 1, rotate: 6 } : undefined}
                  transition={reduce ? { duration: 0.2 } : { type: "spring", duration: 0.5, bounce: 0.35, delay: 0.32 }}
                >
                  <svg viewBox="0 0 100 116" className="h-12 w-10 text-cobalt sm:h-14 sm:w-12">
                    <g filter="url(#wobble)">
                      <path
                        d="M36 74 L28 112 L42 103 L50 112 L52 76"
                        fill="currentColor"
                        fillOpacity={0.18}
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinejoin="round"
                      />
                      <path
                        d="M64 74 L72 112 L58 103 L50 112 L48 76"
                        fill="currentColor"
                        fillOpacity={0.18}
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinejoin="round"
                      />
                      <path d={SEAL} fill="#F1E1C1" stroke="currentColor" strokeWidth={2} />
                      <path d={SEAL} fill="currentColor" fillOpacity={0.12} />
                      <circle cx="50" cy="50" r="31" fill="none" stroke="currentColor" strokeWidth={1.5} strokeDasharray="3 3" />
                      <text
                        x="50"
                        y="55"
                        textAnchor="middle"
                        fontSize="14"
                        fontFamily="var(--font-geist-mono)"
                        fontWeight="600"
                        fill="currentColor"
                        letterSpacing="1"
                      >
                        CERT
                      </text>
                    </g>
                  </svg>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Ruled notebook card for degrees */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: 1.4 }}
            animate={eduInView ? { opacity: 1, y: 0, rotate: 0.7 } : undefined}
            whileHover={reduce ? undefined : { rotate: 0, y: -4 }}
            transition={reduce ? { duration: 0.25 } : { type: "spring", duration: 0.65, bounce: 0.22, delay: 0.08 }}
            className="relative overflow-hidden rounded-[6px_22px_22px_6px] bg-[#FBFAF6] pb-8 pl-14 pr-5 pt-11 shadow-[0_1px_0_rgba(0,0,0,.05),0_18px_40px_-24px_rgba(0,0,0,.25)] sm:pl-20 sm:pr-7"
            style={{
              backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${RULE - 1}px, rgba(43,59,230,.14) ${RULE - 1}px, rgba(43,59,230,.14) ${RULE}px)`,
              backgroundPosition: `0 ${RULE - 12}px`,
            }}
          >
            {/* red margin + binder holes */}
            <div aria-hidden className="absolute bottom-0 left-10 top-0 w-px bg-[#E5322B]/35 sm:left-14" />
            <div aria-hidden className="absolute bottom-0 left-[2.7rem] top-0 w-px bg-[#E5322B]/20 sm:left-[3.7rem]" />
            <div aria-hidden className="absolute left-2.5 top-0 flex h-full flex-col justify-around py-8 sm:left-4">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-4 w-4 rounded-full bg-paper shadow-[inset_0_2px_3px_rgba(0,0,0,.18)] sm:h-4.5 sm:w-4.5"
                />
              ))}
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p className="font-hand text-[17px] tracking-[0.08em] text-ink-3 uppercase">Education</p>
              <p className="font-hand text-[18px] text-ink-3 sm:text-[20px]">neat notes</p>
            </div>

            <ul className="mt-5 space-y-5 sm:space-y-6">
              {degrees.map((d, i) => (
                <motion.li
                  key={d.title}
                  initial={{ opacity: 0, x: 10 }}
                  animate={eduInView ? { opacity: 1, x: 0 } : undefined}
                  transition={reduce ? { duration: 0.2 } : { duration: 0.45, ease: [0.23, 1, 0.32, 1], delay: 0.14 + i * 0.12 }}
                  className="flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-hand block text-[20px] leading-none text-cobalt sm:text-[22px]">{d.when}</span>
                    <h4 className="font-hand mt-1 text-[21px] leading-[1.08] font-bold text-ink sm:text-[26px] sm:leading-[1.05]">
                      {d.title}
                    </h4>
                    <p className="font-hand mt-1 text-[17px] leading-[1.15] text-ink-2 sm:text-[20px] sm:leading-[1.1]">{d.place}</p>
                  </div>
                  <span className="relative grid h-11 w-11 shrink-0 place-items-center sm:h-12 sm:w-12">
                    <DrawOnView
                      className="absolute inset-0 h-full w-full text-cobalt"
                      d="M30 4 C 12 3 3 16 5 30 C 7 46 22 54 36 51 C 50 48 56 34 53 21 C 50 9 38 2 24 6"
                      viewBox="0 0 58 58"
                      strokeWidth={2.2}
                      delay={200 + i * 180}
                    />
                    <span className="font-hand text-[14px] font-bold text-ink sm:text-[16px]">{d.short}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </>
  );
}
