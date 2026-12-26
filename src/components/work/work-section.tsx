"use client";

import Link from "next/link";
import { useLayoutEffect, useMemo, useRef, useState, ViewTransition, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/content/site";
import { Cover } from "./cover";
import { useSound } from "@/components/providers/sound";
import { DrawOnView } from "@/components/doodle/draw-on-view";
import { Icon } from "@/components/doodle/icon";

gsap.registerPlugin(ScrollTrigger);

type Filter = string;

export function WorkSection({ projects }: { projects: Project[] }) {
  const kinds = useMemo(() => Array.from(new Set(projects.map((p) => p.kind))), [projects]);
  const filters = useMemo(() => ["All", ...kinds], [kinds]);
  const [filter, setFilter] = useState<Filter>("All");
  const { play } = useSound();
  const list = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.kind === filter)), [filter, projects]);

  return (
    <section id="work" className="relative px-4 pb-[20vh] pt-32 md:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-ink-3">(SELECTED WORK)</p>
            <h2 className="relative mt-3 text-[clamp(40px,5.4vw,80px)] font-medium leading-[0.95] tracking-[-0.04em]">
              Things I&apos;ve
              <span className="relative ml-[0.25em] inline-block">
                made
                <DrawOnView className="absolute -bottom-3 left-0 h-4 w-full text-cobalt" d="M2 10 C 40 2 90 4 150 8 S 230 12 238 6" viewBox="0 0 240 16" />
              </span>
            </h2>
          </div>
          {kinds.length > 1 && (
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-1.5 rounded-full bg-paper-2 p-1">
            {filters.map((f) => {
              const count = f === "All" ? projects.length : projects.filter((p) => p.kind === f).length;
              return (
                <button
                  key={f}
                  aria-pressed={filter === f}
                  onClick={() => {
                    if (f === filter) return;
                    setFilter(f);
                    play("tick");
                  }}
                  className={`press rounded-full px-4 py-2 text-sm transition-colors duration-150 ${
                    filter === f ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {f}
                  <sup className="ml-0.5 text-[10px] opacity-60">{count}</sup>
                </button>
              );
            })}
          </div>
          )}
          {kinds.length <= 1 && (
            <a href="https://github.com/aadiverma4206" target="_blank" rel="noreferrer" className="squiggle inline-flex items-center gap-1.5 text-[15px] text-ink-2">
              <Icon name="github" className="h-4 w-4" />
              More on GitHub
              <Icon name="arrow-up-right" className="h-3.5 w-3.5 text-ink-3" />
            </a>
          )}
        </div>

        <Stack key={filter} list={list} />
      </div>
    </section>
  );
}

/**
 * Sticky stack: each card pins a little lower than the last, and the cards
 * behind sink back (scale + shade) as the next one slides over them.
 */
function Stack({ list }: { list: Project[] }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next || reduce) return;
        const depth = cards.length - i - 1;
        gsap.to(card.querySelector("[data-card-inner]"), {
          scale: 1 - Math.min(depth, 3) * 0.035,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
        });
        gsap.to(card.querySelector("[data-card-shade]"), {
          opacity: 0.18,
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true },
        });
      });
      ScrollTrigger.refresh();
    }, root);
    return () => ctx.revert();
  }, [list]);

  return (
    <div ref={root} className="swap-enter mt-14 flex flex-col gap-[10vh] md:gap-[14vh]">
      {list.map((p, i) => (
        <div
          key={p.slug}
          data-card
          className="sticky top-[calc(4.75rem+var(--i)*14px)] md:top-[calc(10vh+var(--i)*26px)]"
          style={{ "--i": i } as CSSProperties}
        >
          <Card project={p} index={i} />
        </div>
      ))}
    </div>
  );
}

function Card({ project, index }: { project: Project; index: number }) {
  const { play } = useSound();
  return (
    <Link
      href={`/work/${project.slug}`}
      data-cursor="open case"
      onPointerEnter={() => play("tick")}
      className="group block outline-none"
    >
      <div
        data-card-inner
        className="relative mx-auto flex h-auto min-h-[min(74vh,600px)] origin-top flex-col overflow-hidden rounded-[var(--radius-card)] border border-ink/[0.06] bg-paper p-3 shadow-[0_30px_60px_-30px_rgba(17,17,17,.35)] will-change-transform md:h-[min(74vh,680px)] md:flex-row md:p-4"
      >
        <div className="flex shrink-0 flex-col justify-between p-4 md:w-[40%] md:p-6 lg:w-[34%]">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-ink-3">
              {String(index + 1).padStart(2, "0")} · {project.kind.toUpperCase()}
              {project.year ? ` · ${project.year}` : ""}
            </p>
            <h3 className="mt-4 text-[clamp(28px,3.6vw,56px)] font-medium leading-[0.95] tracking-[-0.04em]">{project.title}</h3>
            <p className="mt-4 max-w-[30ch] text-[16px] leading-relaxed text-ink-2">{project.blurb}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {project.stack.map((t) => (
                <li key={t} className="rounded-full border border-ink/10 px-2.5 py-1 text-[12px] text-ink-2">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="font-hand text-[22px] leading-none text-ink-2">{project.role}</span>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-paper transition-transform duration-200 ease-[var(--ease-out)] group-hover:-rotate-45">
              <Icon name="arrow-right" className="h-5 w-5" strokeWidth={2} />
            </span>
          </div>
        </div>
        <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
          <div className="relative grid min-h-[220px] flex-1 overflow-hidden rounded-[20px] sm:min-h-[260px] md:min-h-0">
            <Cover
              project={project}
              className="h-full min-h-[220px] w-full transition-transform duration-500 ease-[var(--ease-out)] sm:min-h-[260px] md:min-h-0 [@media(hover:hover)]:group-hover:scale-[1.03]"
            />
          </div>
        </ViewTransition>
        <div data-card-shade aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
      </div>
    </Link>
  );
}
