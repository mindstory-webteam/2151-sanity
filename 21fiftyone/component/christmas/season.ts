"use client";

import { useSyncExternalStore } from "react";

/**
 * Christmas season window (inclusive). Outside it every festive component
 * renders nothing, so you never have to remove anything in January.
 * Months are 1–12.
 */
export const FESTIVE_WINDOW = { from: { month: 11, day: 25 }, to: { month: 1, day: 6 } };

export function inFestiveWindow(d = new Date()) {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const { from, to } = FESTIVE_WINDOW;
  const afterStart = m > from.month || (m === from.month && day >= from.day);
  const beforeEnd = m < to.month || (m === to.month && day <= to.day);
  // window wraps over New Year
  return from.month > to.month ? afterStart || beforeEnd : afterStart && beforeEnd;
}

export type FestiveState = {
  /** in season (or forced) — decorations may show */
  season: boolean;
  /** visitor hasn't switched effects off with the pill */
  enabled: boolean;
  /** prefers-reduced-motion */
  reduced: boolean;
  /** season && enabled */
  on: boolean;
};

const STORAGE_KEY = "21fo-xmas";
const OFF: FestiveState = { season: false, enabled: true, reduced: false, on: false };

let forced = false;
let state: FestiveState = OFF;
const listeners = new Set<() => void>();

function read(): FestiveState {
  let enabled = true;
  let force = forced;
  try {
    enabled = localStorage.getItem(STORAGE_KEY) !== "off";
    // ?xmas=1 previews the layer outside the season (handy for testing)
    if (new URLSearchParams(location.search).get("xmas") === "1") force = true;
  } catch {}
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const season = force || inFestiveWindow();
  return { season, enabled, reduced, on: season && enabled };
}

function refresh() {
  const next = read();
  if (
    next.season !== state.season ||
    next.enabled !== state.enabled ||
    next.reduced !== state.reduced
  ) {
    state = next;
    listeners.forEach((l) => l());
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (listeners.size === 1) {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener?.("change", refresh);
    addEventListener("storage", refresh);
  }
  refresh();
  return () => {
    listeners.delete(cb);
  };
}

export function useFestive(): FestiveState {
  return useSyncExternalStore(subscribe, () => state, () => OFF);
}

export function setFestiveEnabled(on: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {}
  refresh();
}

/** Used by <FestiveLayer force /> to show everything outside the window. */
export function setFestiveForced(on: boolean) {
  if (forced === on) return;
  forced = on;
  refresh();
}
