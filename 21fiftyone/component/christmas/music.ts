"use client";

import { useSyncExternalStore } from "react";

/**
 * Christmas carol player. One shared <audio>, created on the first click
 * (browsers only allow sound after the visitor interacts), looped, faded in
 * and out. It keeps playing across page changes because it lives in the
 * root layout, and pauses while the tab is hidden.
 */
export const CAROL_SRC = "/xmas/carol.mp3";
const VOLUME = 0.42;

let audio: HTMLAudioElement | null = null;
let playing = false;
let fadeRaf = 0;
let resumeOnShow = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function fadeTo(target: number, ms: number, done?: () => void) {
  if (!audio) return;
  cancelAnimationFrame(fadeRaf);
  const a = audio;
  const from = a.volume;
  const t0 = performance.now();
  const step = (now: number) => {
    // rAF's timestamp can be slightly earlier than t0, so keep k (and the volume) inside 0–1
    const k = Math.max(0, Math.min(1, (now - t0) / ms));
    a.volume = Math.max(0, Math.min(1, from + (target - from) * k));
    if (k < 1) fadeRaf = requestAnimationFrame(step);
    else done?.();
  };
  fadeRaf = requestAnimationFrame(step);
}

function ensure() {
  if (audio) return audio;
  audio = new Audio(CAROL_SRC);
  audio.loop = true;
  audio.preload = "auto";
  audio.volume = 0;
  audio.addEventListener("pause", () => {
    if (playing && !document.hidden) {
      playing = false;
      emit();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (!audio) return;
    if (document.hidden && playing) {
      resumeOnShow = true;
      audio.pause();
    } else if (!document.hidden && resumeOnShow) {
      resumeOnShow = false;
      audio.play().then(() => fadeTo(VOLUME, 800)).catch(() => {});
    }
  });
  return audio;
}

export function playCarol() {
  const a = ensure();
  playing = true;
  emit();
  a.play()
    .then(() => fadeTo(VOLUME, 1400))
    .catch(() => {
      playing = false;
      emit();
    });
}

export function stopCarol() {
  if (!audio) return;
  playing = false;
  resumeOnShow = false;
  emit();
  const a = audio;
  fadeTo(0, 600, () => a.pause());
}

export function useCarolPlaying() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => playing,
    () => false
  );
}