"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef } from "react";
import { createLocalStore } from "@/lib/local-store";

const soundStore = createLocalStore<boolean>("sound:v1", false);

/**
 * Tiny synthesized UI sounds: no audio files, off by default.
 *   tick   a soft wooden tap (tabs, hovers, filters)
 *   pop    a rounded, pitched bubble (picking something)
 *   paper  a page rustle with a little thump (opening, shuffling)
 *   chime  two soft notes (sound switched on)
 *
 * Every sound is slightly different each time (pitch and level jitter), so
 * repeats feel hand-made instead of mechanical. All go through one warm
 * master chain: lowpass to take the edge off, then a gentle compressor.
 */
type SoundName = "tick" | "pop" | "paper" | "chime";
type Ctx = { enabled: boolean; toggle: () => void; play: (s: SoundName) => void };

const SoundContext = createContext<Ctx>({ enabled: false, toggle: () => {}, play: () => {} });
export const useSound = () => useContext(SoundContext);

/* C major pentatonic, around C5: pops land on these so a run of clicks sounds musical. */
const NOTES = [523.25, 587.33, 659.25, 783.99, 880];
const jitter = (amount: number) => 1 + (Math.random() * 2 - 1) * amount;

type Engine = { ac: AudioContext; master: GainNode; noise: AudioBuffer };

function createEngine(): Engine | null {
  if (typeof AudioContext === "undefined") return null;
  try {
    const ac = new AudioContext();
    const master = ac.createGain();
    master.gain.value = 0.9;
    const warm = ac.createBiquadFilter();
    warm.type = "lowpass";
    warm.frequency.value = 7000;
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    master.connect(warm).connect(comp).connect(ac.destination);

    // One shared second of "paper" noise: soft hiss with sparse crackles.
    const noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const hiss = (Math.random() * 2 - 1) * 0.5;
      const crackle = Math.random() < 0.004 ? (Math.random() * 2 - 1) * 1.6 : 0;
      d[i] = hiss + crackle;
    }
    return { ac, master, noise };
  } catch {
    return null;
  }
}

/** Attack/decay envelope on a fresh gain node. */
function env(ac: AudioContext, t: number, peak: number, attack: number, decay: number) {
  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  return g;
}

function tone(e: Engine, t: number, type: OscillatorType, from: number, to: number, glide: number, peak: number, decay: number) {
  const { ac, master } = e;
  const o = ac.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + glide);
  const g = env(ac, t, peak, 0.006, decay);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + decay + 0.05);
}

function rustle(e: Engine, t: number, from: number, to: number, peak: number, length: number) {
  const { ac, master, noise } = e;
  const src = ac.createBufferSource();
  src.buffer = noise;
  const bp = ac.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 0.9;
  bp.frequency.setValueAtTime(from, t);
  bp.frequency.exponentialRampToValueAtTime(to, t + length);
  const g = env(ac, t, peak, 0.018, length);
  src.connect(bp).connect(g).connect(master);
  src.start(t, Math.random() * 0.6, length + 0.05);
}

function synth(e: Engine, name: SoundName) {
  const t = e.ac.currentTime + 0.005;
  switch (name) {
    case "tick": {
      const f = 1500 * jitter(0.06);
      tone(e, t, "sine", f, f * 0.62, 0.03, 0.07 * jitter(0.15), 0.055);
      rustle(e, t, 5200, 4200, 0.02, 0.012);
      return;
    }
    case "pop": {
      const n = NOTES[Math.floor(Math.random() * NOTES.length)];
      tone(e, t, "sine", n * 0.55, n, 0.045, 0.11 * jitter(0.1), 0.16);
      tone(e, t + 0.008, "triangle", n * 1.5, n * 2, 0.04, 0.018, 0.09);
      return;
    }
    case "paper": {
      rustle(e, t, 900 * jitter(0.1), 3600 * jitter(0.1), 0.16, 0.2);
      rustle(e, t + 0.07, 2400, 5200, 0.06, 0.12);
      tone(e, t, "sine", 150, 85, 0.06, 0.06, 0.08);
      return;
    }
    case "chime": {
      tone(e, t, "sine", 659.25, 659.25, 0.01, 0.09, 0.35);
      tone(e, t + 0.09, "sine", 987.77, 987.77, 0.01, 0.07, 0.5);
      tone(e, t + 0.09, "triangle", 1975.5, 1975.5, 0.01, 0.01, 0.3);
      return;
    }
  }
}

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const enabled = soundStore.use();
  const engine = useRef<Engine | null>(null);
  const last = useRef(0);

  useEffect(() => {
    return () => {
      const ac = engine.current?.ac;
      engine.current = null;
      if (ac && ac.state !== "closed") void ac.close().catch(() => {});
    };
  }, []);

  const fire = useCallback((name: SoundName) => {
    const now = performance.now();
    if (now - last.current < 45) return; // never machine-gun
    last.current = now;
    engine.current ??= createEngine();
    if (!engine.current) return;
    if (engine.current.ac.state === "suspended") void engine.current.ac.resume().catch(() => {});
    synth(engine.current, name);
  }, []);

  const toggle = useCallback(() => {
    const next = !soundStore.get();
    soundStore.set(next);
    if (next) fire("chime");
  }, [fire]);

  const play = useCallback(
    (name: SoundName) => {
      if (enabled) fire(name);
    },
    [enabled, fire],
  );

  const value = useMemo(() => ({ enabled, toggle, play }), [enabled, toggle, play]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}
