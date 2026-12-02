"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { GiftBase, GiftLid, GIFT_PALETTES, XM } from "./art";
import { useFestive } from "./season";

/* ───────────── little particle bursts (snow from the Snow button, notes from the music button) ───────────── */
let layer: HTMLDivElement | null = null;
function fxLayer() {
  if (layer && document.body.contains(layer)) return layer;
  layer = document.createElement("div");
  layer.className = "xm-fx";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  return layer;
}

const NOTE_GLYPHS = ["♪", "♫", "♬", "♩"];

export function burst(from: HTMLElement, kind: "snow" | "notes", count = kind === "snow" ? 18 : 7) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = from.getBoundingClientRect();
  const root = fxLayer();
  for (let i = 0; i < count; i++) {
    const el = document.createElement("i");
    el.className = kind === "snow" ? "xm-burst-flake" : "xm-burst-note";
    const x = r.left + r.width * (0.15 + Math.random() * 0.7);
    const y = r.top + r.height * 0.3;
    el.style.left = x + "px";
    el.style.top = y + "px";
    if (kind === "snow") {
      const s = 3 + Math.random() * 5;
      el.style.width = el.style.height = s + "px";
      el.style.setProperty("--dx", (Math.random() - 0.5) * 130 + "px");
      el.style.setProperty("--up", -(30 + Math.random() * 60) + "px");
      el.style.setProperty("--down", 70 + Math.random() * 120 + "px");
      el.style.animationDuration = 1.3 + Math.random() * 1.1 + "s";
    } else {
      el.textContent = NOTE_GLYPHS[i % NOTE_GLYPHS.length];
      el.style.setProperty("--dx", (Math.random() - 0.5) * 70 + "px");
      el.style.setProperty("--up", -(60 + Math.random() * 70) + "px");
      el.style.color = [XM.goldLight, "#fff", XM.red][i % 3];
      el.style.animationDuration = 1.4 + Math.random() * 0.8 + "s";
    }
    el.style.animationDelay = Math.random() * 0.25 + "s";
    el.addEventListener("animationend", () => el.remove());
    root.appendChild(el);
  }
}

/* ───────────── sparkles that trail the cursor (desktop mouse only) ───────────── */
export function CursorSparkles() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0;
    let lx = 0;
    let ly = 0;
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      const dist = Math.hypot(e.clientX - lx, e.clientY - ly);
      if (now - last < 45 || dist < 14) return;
      last = now;
      lx = e.clientX;
      ly = e.clientY;
      const el = document.createElement("i");
      el.className = "xm-spark" + (Math.random() < 0.35 ? " is-snow" : "");
      el.style.left = e.clientX + (Math.random() - 0.5) * 10 + "px";
      el.style.top = e.clientY + (Math.random() - 0.5) * 10 + "px";
      el.style.setProperty("--dx", (Math.random() - 0.5) * 26 + "px");
      el.style.setProperty("--s", 0.6 + Math.random() * 0.7 + "");
      el.addEventListener("animationend", () => el.remove());
      fxLayer().appendChild(el);
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

/* ───────────── a shower of gifts when a section scrolls into view ─────────────
   Drop it anywhere inside a section:  <GiftRain />
   It takes no space and doesn't change the section's layout. */
type Drop = { id: number; x: number; size: number; p: number; dur: number; delay: number; spin: number; sway: number };

export function GiftRain({ count = 10 }: { count?: number }) {
  const { on, reduced } = useFestive();
  const ref = useRef<HTMLSpanElement>(null);
  const [drops, setDrops] = useState<Drop[]>([]);

  useEffect(() => {
    if (!on || reduced) return;
    const section = ref.current?.parentElement;
    if (!section) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        // start once the section fills a third of the screen (works for very tall sections too)
        const need = Math.min(innerHeight * 0.35, e.boundingClientRect.height * 0.3);
        if (!e.isIntersecting || e.intersectionRect.height < need) return;
        io.disconnect();
        const n = innerWidth < 640 ? Math.ceil(count * 0.6) : count;
        setDrops(
          Array.from({ length: n }, (_, i) => ({
            id: i,
            x: 4 + ((i + Math.random() * 0.8) / n) * 90,
            size: 24 + Math.random() * 18,
            p: i % GIFT_PALETTES.length,
            dur: 3.4 + Math.random() * 1.8,
            delay: Math.random() * 1.6,
            spin: (Math.random() - 0.5) * 300,
            sway: (Math.random() - 0.5) * 80,
          }))
        );
        t = setTimeout(() => setDrops([]), 8000);
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) }
    );
    io.observe(section);
    return () => {
      io.disconnect();
      if (t) clearTimeout(t);
    };
  }, [on, reduced, count]);

  return (
    <span ref={ref} className="xm-rain-anchor" aria-hidden="true">
      {drops.length > 0 &&
        createPortal(
        <span className="xm-rain" aria-hidden="true">
          {drops.map((d) => {
            const p = GIFT_PALETTES[d.p];
            return (
              <span
                key={d.id}
                className="xm-rain-gift"
                style={{
                  left: d.x + "%",
                  ["--s" as string]: d.size + "px",
                  ["--spin" as string]: d.spin + "deg",
                  ["--sway" as string]: d.sway + "px",
                  animationDuration: d.dur + "s",
                  animationDelay: d.delay + "s",
                }}
              >
                <span className="xm-gift-static" style={{ ["--s" as string]: d.size + "px" }}>
                  <span className="xm-gift-lidwrap">
                    <GiftLid p={p} />
                  </span>
                  <GiftBase p={p} />
                </span>
              </span>
            );
          })}
        </span>,
          document.body
        )}
    </span>
  );
}

/* ───────────── glass baubles hanging from the top of a section ─────────────
   Put inside a position:relative section:  <Baubles side="right" />  */
const BAUBLES = [
  { len: 70, size: 34, color: XM.red, shine: "#ff8a7f", delay: 0 },
  { len: 120, size: 44, color: "#c9a14a", shine: "#ffe7a8", delay: -1.1 },
  { len: 46, size: 26, color: "#e9e2d8", shine: "#ffffff", delay: -0.5 },
  { len: 96, size: 30, color: "#2f5a46", shine: "#7fb79c", delay: -1.7 },
];

export function Baubles({ side = "right", inset = "6%", count = 4 }: { side?: "left" | "right"; inset?: string; count?: number }) {
  const { on, reduced } = useFestive();
  if (!on) return null;
  return (
    <div className={"xm-baubles" + (reduced ? " is-still" : "")} style={{ [side]: inset }} aria-hidden="true" data-no-snow>
      {BAUBLES.slice(0, count).map((b, i) => (
        <span
          key={i}
          className="xm-bauble"
          style={{ ["--len" as string]: b.len + "px", ["--size" as string]: b.size + "px", animationDelay: b.delay + "s" }}
        >
          <span className="xm-bauble-string" />
          <svg viewBox="0 0 40 46" className="xm-bauble-ball">
            <defs>
              <radialGradient id={`xmb${i}`} cx="35%" cy="38%" r="70%">
                <stop offset="0" stopColor={b.shine} />
                <stop offset=".45" stopColor={b.color} />
                <stop offset="1" stopColor="#000" stopOpacity=".55" />
              </radialGradient>
            </defs>
            <rect x="15" y="0" width="10" height="7" rx="1.5" fill={XM.gold} />
            <rect x="15" y="0" width="10" height="2.2" fill="#fff" opacity=".35" />
            <circle cx="20" cy="26" r="19" fill={`url(#xmb${i})`} />
            <circle cx="20" cy="26" r="19" fill={b.color} opacity=".18" />
            <ellipse cx="13" cy="18" rx="4" ry="6" fill="#fff" opacity=".45" transform="rotate(30 13 18)" />
            <path d="M3 28 Q20 34 37 28" stroke="#fff" strokeOpacity=".25" strokeWidth="1.4" fill="none" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/* ───────────── days to Christmas ───────────── */
export function countdownText(d = new Date()) {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  if (m === 12 && day === 24) return "Christmas Eve";
  if (m === 12 && day === 25) return "Merry Christmas";
  if ((m === 12 && day > 25) || m === 1) return `Happy New Year ${m === 1 ? d.getFullYear() : d.getFullYear() + 1}`;
  const xmas = new Date(d.getFullYear(), 11, 25);
  const days = Math.ceil((xmas.getTime() - new Date(d.getFullYear(), d.getMonth(), day).getTime()) / 86400000);
  return `${days} days to Christmas`;
}
