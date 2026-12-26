"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Avatar, DEFAULT_AVATAR } from "./avatar";
import { BODIES, GLASSES_IDS, HEADS, ITEM_IDS, TINTS, type AvatarConfig } from "./parts";
import { setAvatar } from "./store";
import { useSound } from "@/components/providers/sound";
import { Icon } from "@/components/doodle/icon";

const TABS = [
  { id: "head", label: "Hair", note: "pick a do", options: HEADS, viewBox: "90 20 240 250" },
  { id: "body", label: "Outfit", note: "what am I wearing?", options: BODIES, viewBox: "20 150 380 270" },
  { id: "item", label: "Holding", note: "something in hand", options: ITEM_IDS, viewBox: "20 20 380 400" },
  { id: "glasses", label: "Glasses", note: "for the squint", options: GLASSES_IDS, viewBox: "130 100 160 130" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/* Same hand-drawn box the stack cards use, stretched to fit. */
const BOX = "M6 8 C 120 3 260 5 394 7 C 397 70 396 150 393 213 C 260 217 130 216 7 212 C 3 150 4 70 6 8 Z";

/**
 * The wardrobe: a full-width fitting room under the hero. A live mirror on
 * the left, the rails of options on the right.
 */
export function AvatarBuilder({ config, onDone }: { config: AvatarConfig; onDone: () => void }) {
  const [tab, setTab] = useState<TabId>("head");
  const { play } = useSound();
  const reduce = useReducedMotion();
  const active = TABS.find((t) => t.id === tab)!;

  const surprise = () => {
    const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
    setAvatar({
      head: pick(HEADS),
      body: pick(BODIES),
      item: pick(ITEM_IDS),
      glasses: pick(GLASSES_IDS),
      tint: Math.floor(Math.random() * TINTS.length),
    });
    play("paper");
  };

  return (
    <div className="relative p-5 md:p-8">
      <svg aria-hidden viewBox="0 0 400 220" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full text-ink">
        <path d={BOX} fill="var(--paper-2)" fillOpacity={0.75} stroke="currentColor" strokeOpacity={0.3} strokeWidth={1.6} vectorEffect="non-scaling-stroke" filter="url(#wobble)" />
      </svg>

      <div className="relative grid gap-8 lg:grid-cols-[300px_1fr] lg:gap-10">
        {/* Mirror */}
        <div className="flex flex-col items-center gap-4 lg:items-stretch">
          <div className="flex w-full items-baseline justify-between">
            <p className="font-hand text-[30px] leading-none text-ink">the wardrobe</p>
            <span className="font-mono text-[11px] tracking-[0.2em] text-ink-3">FITTING ROOM</span>
          </div>
          <div className="relative w-full max-w-[300px] overflow-hidden rounded-[22px] bg-paper">
            <div aria-hidden className="absolute inset-x-6 bottom-0 h-3 rounded-full bg-ink/5 blur-[2px]" />
            <Avatar config={config} boil className="relative mx-auto mt-3 aspect-[400/420] w-[90%]" title="Your outfit for me" />
          </div>

          <div className="flex w-full max-w-[300px] flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-ink-3">Shirt colour</span>
              <div className="flex gap-1.5">
                {TINTS.map((c, i) => (
                  <button
                    key={c}
                    aria-label={`Shirt colour ${i + 1}`}
                    aria-pressed={config.tint === i}
                    onClick={() => {
                      setAvatar({ tint: i });
                      play("pop");
                    }}
                    className={`press h-7 w-7 rounded-full border-2 transition-[border-color,transform] duration-150 ${
                      config.tint === i ? "scale-110 border-ink" : "border-ink/15 hover:border-ink/40"
                    }`}
                    style={{ background: c }}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={surprise} className="press inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[14px] text-paper hover:bg-ink-2">
                <Icon name="dice" className="h-4 w-4" />
                Surprise me
              </button>
              <button
                onClick={() => {
                  setAvatar(DEFAULT_AVATAR);
                  play("tick");
                }}
                className="press inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2.5 text-[14px] hover:border-ink/40"
              >
                <Icon name="rotate-ccw" className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Rails */}
        <div className="relative flex min-w-0 flex-col">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div role="tablist" aria-label="Avatar parts" className="flex flex-wrap gap-1 text-[16px]">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  onClick={() => {
                    setTab(t.id);
                    play("tick");
                  }}
                  className={`press relative px-3.5 py-2.5 transition-colors duration-150 ${tab === t.id ? "text-ink" : "text-ink-3 hover:text-ink-2"}`}
                >
                  {t.label}
                  {tab === t.id && (
                    <motion.svg
                      layoutId="tab-scribble"
                      transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                      viewBox="0 0 60 8"
                      className="absolute bottom-0.5 left-1/2 h-2 w-12 -translate-x-1/2 text-cobalt"
                      aria-hidden
                    >
                      <path d="M2 5 Q 15 1 30 4 T 58 3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </motion.svg>
                  )}
                </button>
              ))}
            </div>
            <button onClick={onDone} className="press font-hand inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[22px] text-cobalt hover:text-ink">
              done, looking good
              <Icon name="check" className="h-4 w-4" strokeWidth={2.4} />
            </button>
          </div>

          <p className="font-hand mt-3 text-[20px] text-ink-3">{active.note}</p>

          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={tab}
              role="tabpanel"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
              className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-5"
            >
              {active.options.map((opt, i) => {
                const selected = config[tab] === opt;
                return (
                  <motion.button
                    key={opt}
                    initial={reduce ? false : { opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", duration: 0.4, bounce: 0.2, delay: reduce ? 0 : 0.025 * i }}
                    aria-label={`${active.label}: ${opt}`}
                    aria-pressed={selected}
                    onClick={() => {
                      setAvatar({ [tab]: opt } as Partial<AvatarConfig>);
                      play("pop");
                    }}
                    className={`press group relative aspect-square overflow-hidden rounded-[20px] border-2 bg-paper transition-colors duration-150 ${
                      selected ? "border-ink" : "border-paper-3 hover:border-ink-3/40"
                    }`}
                    style={{ rotate: `${((i * 37) % 5) - 2}deg` }}
                  >
                    <Avatar
                      config={{ ...config, [tab]: opt }}
                      boil={false}
                      viewBox={active.viewBox}
                      className="h-full w-full transition-transform duration-200 ease-[var(--ease-out)] group-hover:scale-[1.05]"
                    />
                    <span className="font-hand absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full bg-paper/90 px-2 py-0.5 text-[16px] leading-none text-ink-2">
                      {opt}
                    </span>
                    {selected && (
                      <motion.span
                        layoutId={`picked-${tab}`}
                        className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-cobalt text-paper"
                        transition={{ type: "spring", duration: 0.3, bounce: 0.2 }}
                      >
                        <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                      </motion.span>
                    )}
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <p className="font-hand mt-auto pt-6 text-right text-[19px] text-ink-2">saved. I&apos;ll remember this outfit</p>
        </div>
      </div>
    </div>
  );
}
