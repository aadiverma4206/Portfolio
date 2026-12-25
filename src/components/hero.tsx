"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Avatar } from "@/components/avatar/avatar";
import { AvatarBuilder } from "@/components/avatar/builder";
import { useAvatar, setAvatar } from "@/components/avatar/store";
import { TINTS } from "@/components/avatar/parts";
import { Annotation } from "@/components/doodle/annotation";
import { useSound } from "@/components/providers/sound";
import { useLenis } from "@/components/providers/smooth-scroll";
import type { SiteInfo } from "@/content/site";

/*
 * Hero choreography (seen once per visit, so it may breathe):
 *   Lead      avatar inks itself in            0 → ~2.2s
 *   Support   heading lines rise               120ms / 220ms, 900ms each
 *   Support   tagline + buttons fade up        420ms / 520ms
 *   Decor     handwritten notes + arrows       after the face is drawn (~1.6s)
 */
export function Hero({ site }: { site: Pick<SiteInfo, "name" | "role" | "tagline" | "calUrl"> }) {
  const config = useAvatar();
  const [open, setOpen] = useState(false);
  const [intro, setIntro] = useState(true);
  const { play } = useSound();
  const lenisRef = useLenis();
  const reduce = useReducedMotion();

  // After the intro, parts swapped in the builder draw instantly (no long delays).
  useEffect(() => {
    const id = setTimeout(() => setIntro(false), 2600);
    return () => clearTimeout(id);
  }, []);

  const go = (hash: string) => {
    const matches = Array.from(document.querySelectorAll<HTMLElement>(hash));
    const el = matches.find((node) => node.getClientRects().length > 0) ?? matches[0];
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { offset: -20, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="top" className="relative overflow-x-clip px-5 pb-24 pt-28 md:px-8 lg:min-h-dvh lg:pt-0">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 lg:min-h-dvh lg:grid-cols-[1.08fr_1fr] lg:gap-10">
        {/* Copy */}
        <div className="min-w-0 text-center lg:text-left">
          <p className="font-hand fade-in text-[28px] text-cobalt" style={{ "--delay": "60ms" } as CSSProperties}>
            hello there, I&apos;m {site.name}!
          </p>
          <h1 className="mt-2 text-[clamp(34px,5.3vw,84px)] font-medium leading-[0.94] tracking-[-0.045em] sm:text-[clamp(44px,5.3vw,84px)] lg:whitespace-nowrap">
            <span className="rise-line">
              <span style={{ "--delay": "120ms" } as CSSProperties}>I doodle ideas,</span>
            </span>
            <span className="rise-line">
              <span style={{ "--delay": "220ms" } as CSSProperties}>
                then I <em className="font-hand not-italic text-[1.12em] tracking-normal text-cobalt">ship</em> them.
              </span>
            </span>
          </h1>
          <p
            className="fade-up mx-auto mt-7 max-w-[44ch] text-[17px] leading-relaxed text-ink-2 lg:mx-0"
            style={{ "--delay": "420ms" } as CSSProperties}
          >
            {site.role}. {site.tagline}
          </p>
          <div
            className="fade-up mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            style={{ "--delay": "520ms" } as CSSProperties}
          >
            <button onClick={() => go("#work")} className="press rounded-full bg-ink px-5 py-3 text-[15px] text-paper hover:bg-ink-2">
              See my work
            </button>
            <a
              href={site.calUrl}
              target={site.calUrl.startsWith("mailto:") ? undefined : "_blank"}
              rel={site.calUrl.startsWith("mailto:") ? undefined : "noreferrer"}
              className="press rounded-full border border-ink/15 px-5 py-3 text-[15px] hover:border-ink/40"
            >
              Book a call ↗
            </a>
          </div>
        </div>

        {/* Avatar card */}
        <div className="relative mx-auto w-full max-w-[440px] lg:mr-0 lg:mt-24">
          <Annotation
            arrow="down-right"
            delay={1600}
            className="absolute -left-36 -top-14 hidden xl:flex"
            arrowClassName="h-16 w-16 mt-5"
          >
            that&apos;s me!
            <br />
            (roughly)
          </Annotation>

          <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-paper-2">
            <Avatar
              config={config}
              draw={intro}
              title={`Hand-drawn portrait of ${site.name}`}
              className="mx-auto mt-6 aspect-[400/420] w-[92%]"
            />
            <button
              aria-label="Change shirt colour"
              data-cursor="new colour"
              onClick={() => {
                setAvatar({ tint: (config.tint + 1) % TINTS.length });
                play("pop");
              }}
              className="press absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-paper shadow-[0_1px_0_rgba(0,0,0,.06),0_8px_24px_-8px_rgba(0,0,0,.18)]"
            >
              <PaletteIcon />
            </button>
          </div>

          <div className="relative">
            <button
              onClick={() => {
                const next = !open;
                setOpen(next);
                play("paper");
                if (next) setTimeout(() => go("#wardrobe"), 60);
              }}
              aria-expanded={open}
              className="press mx-auto mt-3 flex items-center gap-2 rounded-full px-4 py-2 text-[15px] text-ink-2 hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden fill="none">
                <path d="M4 20 L6 14 L16 4 L20 8 L10 18 Z M14 6 L18 10" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              {open ? "Close the wardrobe" : "Dress me up"}
            </button>
            {!open && (
              <Annotation
                arrow="left"
                delay={1900}
                rotate={4}
                className="absolute left-[calc(50%+86px)] top-0 hidden md:flex"
                arrowClassName="h-10 w-12 mt-1"
                arrowFirst
              >
                psst… try it
              </Annotation>
            )}
          </div>

        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="wardrobe"
            id="wardrobe"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.24, ease: [0.23, 1, 0.32, 1] } }}
            transition={{ duration: reduce ? 0.2 : 0.5, ease: [0.32, 0.72, 0, 1] }}
            className="mx-auto max-w-[1240px] overflow-hidden"
          >
            <div className="pt-10 lg:pt-4">
              <AvatarBuilder
                config={config}
                onDone={() => {
                  setOpen(false);
                  play("paper");
                  go("#top");
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function PaletteIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden fill="none">
      <path
        d="M12 3.5c-4.9 0-8.5 3.6-8.5 8 0 4.3 3.4 8.5 7.6 8.5 1.6 0 2-1 1.6-2.2-.5-1.4.3-2.6 1.8-2.6h2.2c2.4 0 4.3-1.6 4.3-4.2 0-4.1-4-7.5-9-7.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="10.5" r="1.3" fill="currentColor" />
      <circle cx="11.5" cy="7.5" r="1.3" fill="currentColor" />
      <circle cx="15.5" cy="8.5" r="1.3" fill="#2B3BE6" />
    </svg>
  );
}
