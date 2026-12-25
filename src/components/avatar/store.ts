"use client";

import { useSyncExternalStore } from "react";
import { BODIES, GLASSES_IDS, HEADS, ITEM_IDS, TINTS, type AvatarConfig } from "./parts";
import { DEFAULT_AVATAR } from "./avatar";

/** A tiny external store so the avatar you dress up follows you around the site. */
const KEY = "avatar:v2";
let state: AvatarConfig = DEFAULT_AVATAR;
let loaded = false;
const listeners = new Set<() => void>();

function sanitize(raw: unknown): AvatarConfig {
  if (!raw || typeof raw !== "object") return DEFAULT_AVATAR;
  const r = raw as Record<string, unknown>;
  return {
    head: HEADS.includes(r.head as AvatarConfig["head"]) ? (r.head as AvatarConfig["head"]) : DEFAULT_AVATAR.head,
    body: BODIES.includes(r.body as AvatarConfig["body"]) ? (r.body as AvatarConfig["body"]) : DEFAULT_AVATAR.body,
    item: ITEM_IDS.includes(r.item as AvatarConfig["item"]) ? (r.item as AvatarConfig["item"]) : DEFAULT_AVATAR.item,
    glasses: GLASSES_IDS.includes(r.glasses as AvatarConfig["glasses"]) ? (r.glasses as AvatarConfig["glasses"]) : DEFAULT_AVATAR.glasses,
    tint: typeof r.tint === "number" && Number.isInteger(r.tint) && r.tint >= 0 ? r.tint % TINTS.length : DEFAULT_AVATAR.tint,
  };
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = sanitize(JSON.parse(raw));
  } catch {}
}

export function setAvatar(patch: Partial<AvatarConfig>) {
  load();
  state = sanitize({ ...state, ...patch });
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

export function useAvatar(): AvatarConfig {
  return useSyncExternalStore(
    (l) => {
      const prev = state;
      load();
      listeners.add(l);
      // a stored avatar may differ from the server default: notify once on subscribe
      if (state !== prev) {
        queueMicrotask(() => {
          if (listeners.has(l)) l();
        });
      }
      return () => listeners.delete(l);
    },
    () => state,
    () => DEFAULT_AVATAR,
  );
}
