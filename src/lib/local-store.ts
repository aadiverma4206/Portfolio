"use client";

import { useSyncExternalStore } from "react";

/**
 * A localStorage-backed value with useSyncExternalStore: server and initial
 * client hydration render the fallback, then subscribe loads storage cleanly.
 */
export function createLocalStore<T>(key: string, fallback: T) {
  let cache: T = fallback;
  let loaded = false;
  const listeners = new Set<() => void>();

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) cache = JSON.parse(raw) as T;
    } catch {}
  };

  const get = () => {
    load();
    return cache;
  };

  const set = (value: T | ((prev: T) => T)) => {
    cache = typeof value === "function" ? (value as (p: T) => T)(get()) : value;
    try {
      localStorage.setItem(key, JSON.stringify(cache));
    } catch {}
    listeners.forEach((l) => l());
  };

  const subscribe = (l: () => void) => {
    const prev = cache;
    load();
    listeners.add(l);
    if (cache !== prev) queueMicrotask(l);
    return () => listeners.delete(l);
  };

  const use = () => useSyncExternalStore(subscribe, () => cache, () => fallback);
  return { use, set, get };
}
