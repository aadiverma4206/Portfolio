"use client";

import { useSyncExternalStore } from "react";

/**
 * A localStorage-backed value with useSyncExternalStore: server renders the
 * fallback, the client reads storage without a setState-in-effect cascade.
 */
export function createLocalStore<T>(key: string, fallback: T) {
  let cache: T = fallback;
  let loaded = false;
  const listeners = new Set<() => void>();

  const read = () => {
    if (!loaded && typeof window !== "undefined") {
      loaded = true;
      try {
        const raw = localStorage.getItem(key);
        if (raw != null) cache = JSON.parse(raw) as T;
      } catch {}
    }
    return cache;
  };

  const set = (value: T | ((prev: T) => T)) => {
    cache = typeof value === "function" ? (value as (p: T) => T)(read()) : value;
    try {
      localStorage.setItem(key, JSON.stringify(cache));
    } catch {}
    listeners.forEach((l) => l());
  };

  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  };

  const use = () => useSyncExternalStore(subscribe, read, () => fallback);
  return { use, set, get: read };
}
