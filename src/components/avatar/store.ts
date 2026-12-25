"use client";

import { useSyncExternalStore } from "react";
import type { AvatarConfig } from "./parts";
import { DEFAULT_AVATAR } from "./avatar";

/** A tiny external store so the avatar you dress up follows you around the site. */
const KEY = "avatar:v2";
let state: AvatarConfig = DEFAULT_AVATAR;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...DEFAULT_AVATAR, ...JSON.parse(raw) };
  } catch {}
}

export function setAvatar(patch: Partial<AvatarConfig>) {
  state = { ...state, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

export function useAvatar(): AvatarConfig {
  return useSyncExternalStore(
    (l) => {
      load();
      listeners.add(l);
      // a stored avatar may differ from the server default: notify once on subscribe
      queueMicrotask(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => DEFAULT_AVATAR,
  );
}
