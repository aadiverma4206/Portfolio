"use client";

import { useSyncExternalStore } from "react";

/**
 * A localStorage-backed value with useSyncExternalStore: server and initial
 * client hydration render the fallback, then subscribe loads storage cleanly.
 */
export function createLocalStore<T>(key: string, fallback: T, validate?: (value: unknown) => value is T) {
  let cache: T = fallback;
  let loaded = false;
  const listeners = new Set<() => void>();

  const isValid = (value: unknown): value is T => {
    if (validate) return validate(value);
    if (Array.isArray(fallback)) return Array.isArray(value);
    if (typeof fallback === "boolean") return typeof value === "boolean";
    if (typeof fallback === "number") return typeof value === "number" && Number.isFinite(value);
    if (typeof fallback === "string") return typeof value === "string";
    return value !== null && typeof value === "object";
  };

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) {
        const parsed: unknown = JSON.parse(raw);
        if (isValid(parsed)) cache = parsed;
      }
    } catch {}
  };

  const get = () => {
    load();
    return cache;
  };

  const set = (value: T | ((prev: T) => T)) => {
    const next = typeof value === "function" ? (value as (p: T) => T)(get()) : value;
    cache = isValid(next) ? next : fallback;
    try {
      localStorage.setItem(key, JSON.stringify(cache));
    } catch {}
    listeners.forEach((l) => l());
  };

  const subscribe = (l: () => void) => {
    const prev = cache;
    load();
    listeners.add(l);
    if (cache !== prev) {
      queueMicrotask(() => {
        if (listeners.has(l)) l();
      });
    }
    return () => listeners.delete(l);
  };

  const use = () => useSyncExternalStore(subscribe, () => cache, () => fallback);
  return { use, set, get };
}
