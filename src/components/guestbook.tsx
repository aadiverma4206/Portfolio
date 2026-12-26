"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Doodle } from "@/components/doodle/doodle";
import { Icon } from "@/components/doodle/icon";
import { useSound } from "@/components/providers/sound";
import type { Doodle as DoodleName } from "@/content/site";
import { createLocalStore } from "@/lib/local-store";

const SAMPLES: { doodle: DoodleName; by: string }[] = [
  { doodle: "cup", by: "aditya" },
  { doodle: "spark", by: "a friend" },
];

type Note = { id: string; src: string; tilt: number };
const isNoteList = (v: unknown): v is Note[] =>
  Array.isArray(v) &&
  v.every(
    (n) =>
      n &&
      typeof n === "object" &&
      typeof (n as Note).id === "string" &&
      typeof (n as Note).src === "string" &&
      typeof (n as Note).tilt === "number",
  );
const noteStore = createLocalStore<Note[]>("guestbook:v1", [], isNoteList);

const uid = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

/**
 * Leave-a-doodle. Notes are kept in this browser (localStorage) only;
 * a shared wall needs a backend (e.g. a KV store + a route handler).
 */
export function Guestbook() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const activePointer = useRef<number | null>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [color, setColor] = useState("#111111");
  const [dirty, setDirty] = useState(false);
  const dirtyRef = useRef(false);
  const notes = noteStore.use();
  const { play } = useSound();

  const syncCanvas = (c: HTMLCanvasElement) => {
    if (!c.clientWidth || !c.clientHeight) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = Math.round(c.clientWidth * dpr);
    c.height = Math.round(c.clientHeight * dpr);
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  };

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const onResize = () => {
      if (!dirtyRef.current) syncCanvas(c);
    };
    onResize();
    const ro = new ResizeObserver(onResize);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  const pos = (e: React.PointerEvent) => {
    const b = canvas.current!.getBoundingClientRect();
    return { x: e.clientX - b.left, y: e.clientY - b.top };
  };

  const down = (e: React.PointerEvent) => {
    if (drawing.current || !canvas.current) return; // ignore extra fingers
    canvas.current.setPointerCapture(e.pointerId);
    activePointer.current = e.pointerId;
    drawing.current = true;
    const p = pos(e);
    last.current = p;
    dirtyRef.current = true;
    setDirty(true);
    const ctx = canvas.current.getContext("2d");
    if (ctx) {
      const r = (3.2 + Math.min(2, (e.pressure || 0.5) * 2)) / 2;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  const move = (e: React.PointerEvent) => {
    if (!drawing.current || activePointer.current !== e.pointerId || !last.current || !canvas.current) return;
    const ctx = canvas.current.getContext("2d");
    if (!ctx) return;
    const p = pos(e);
    const mid = { x: (last.current.x + p.x) / 2, y: (last.current.y + p.y) / 2 };
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.2 + Math.min(2, (e.pressure || 0.5) * 2);
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.quadraticCurveTo(last.current.x, last.current.y, mid.x, mid.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
  };
  const up = (e: React.PointerEvent) => {
    if (activePointer.current !== e.pointerId) return;
    drawing.current = false;
    activePointer.current = null;
    last.current = null;
  };

  const clear = () => {
    const c = canvas.current;
    if (!c) return;
    c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    dirtyRef.current = false;
    syncCanvas(c);
    setDirty(false);
  };

  const pin = () => {
    if (!dirty || !canvas.current) return;
    const note: Note = { id: uid(), src: canvas.current.toDataURL("image/png"), tilt: Math.random() * 10 - 5 };
    noteStore.set((prev) => [note, ...prev].slice(0, 9));
    clear();
    play("pop");
  };

  return (
    <section id="guestbook" className="px-5 py-28 md:px-8">
      <div className="mx-auto grid max-w-[1100px] gap-12 md:grid-cols-[minmax(0,340px)_1fr] md:gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-ink-3">(GUESTBOOK)</p>
          <h2 className="mt-3 text-[clamp(34px,4vw,56px)] font-medium leading-[0.95] tracking-[-0.04em]">Leave a doodle.</h2>
          <p className="mt-3 text-ink-2">Anything goes: a cat, your name, a tiny sun. It stays on this device.</p>

          <div className="relative mt-6 rounded-[24px] bg-white p-2 shadow-[0_20px_40px_-24px_rgba(17,17,17,.35)]">
            <canvas
              ref={canvas}
              aria-label="Drawing pad"
              onPointerDown={down}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={up}
              className="aspect-[4/3] w-full cursor-crosshair touch-none rounded-[18px] bg-[radial-gradient(#e7e3da_1px,transparent_1.4px)] [background-size:16px_16px]"
            />
            {!dirty && (
              <span className="font-hand pointer-events-none absolute inset-0 flex items-center justify-center gap-2 text-[26px] text-ink-3">
                draw here
                <Icon name="pencil" className="h-5 w-5" wobble />
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {["#111111", "#2B3BE6", "#FF6B3D"].map((c) => (
              <button
                key={c}
                aria-label={`Ink ${c}`}
                aria-pressed={color === c}
                onClick={() => setColor(c)}
                className={`press h-8 w-8 rounded-full border-2 ${color === c ? "border-ink" : "border-transparent"}`}
              >
                <span className="block h-full w-full rounded-full border-2 border-paper" style={{ background: c }} />
              </button>
            ))}
            <span className="flex-1" />
            <button onClick={clear} className="press rounded-full px-4 py-2 text-sm text-ink-2 hover:text-ink">
              Clear
            </button>
            <button
              onClick={pin}
              disabled={!dirty}
              className="press inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-sm text-paper transition-opacity duration-150 disabled:opacity-30"
            >
              <Icon name="pin" className="h-3.5 w-3.5" />
              Pin it
            </button>
          </div>
        </div>

        {/* The wall */}
        <ul className="grid grid-cols-2 content-start gap-3.5 sm:grid-cols-3 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {notes.map((n) => (
              <motion.li
                key={n.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0, rotate: n.tilt }}
                transition={{ type: "spring", duration: 0.55, bounce: 0.3 }}
                className="relative aspect-square rounded-[6px] bg-white p-2 shadow-[0_10px_24px_-14px_rgba(17,17,17,.5)]"
              >
                <Pin />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={n.src} alt="A visitor's doodle" className="h-full w-full object-contain" />
              </motion.li>
            ))}
          </AnimatePresence>
          {SAMPLES.map((s, i) => (
            <li
              key={s.doodle}
              className="relative flex aspect-square flex-col items-center justify-center rounded-[6px] bg-[#FFF8DC] p-3 shadow-[0_10px_24px_-14px_rgba(17,17,17,.5)]"
              style={{ transform: `rotate(${i ? 4 : -3}deg)` }}
            >
              <Pin />
              <Doodle name={s.doodle} className="h-[64%] w-[64%] text-ink" strokeWidth={2.4} />
              <span className="font-hand text-lg text-ink-3">~ {s.by}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Pin() {
  return <span aria-hidden className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-cobalt shadow-[inset_-2px_-2px_0_rgba(0,0,0,.2)]" />;
}
