"use client";

import { useEffect } from "react";

/**
 * A little snow resting on top of buttons — a quarter to half of the top edge,
 * in one of four shapes picked from the button's text (so it never jumps
 * between visits).
 *
 * It doesn't touch your markup or classes: it only adds `data-snowcap`
 * attributes and draws the snow in a ::before / ::after slot the button
 * isn't already using. Buttons that already use both slots, tiny icon
 * buttons, menu items and anything inside [data-no-snow] are left alone.
 */

const SELECTOR = 'button, a, [role="button"], a > span, button > span';
const SKIP =
  '[data-no-snow], aside, [role="tab"], [role="menuitem"], [role="option"], .wa-float, .xm-toggle, .xm-gift, .xm-bgd, input, select, textarea, canvas, video';
const SHAPES = ["a", "b", "c", "d"];

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function isTransparent(c: string) {
  return !c || c === "transparent" || /rgba\(.*,\s*0\)$/.test(c);
}

function looksLikeButton(el: HTMLElement, cs: CSSStyleDeclaration) {
  const r = el.getBoundingClientRect();
  if (r.width < 90 || r.height < 30 || r.height > 90) return false;
  if (cs.display === "none" || cs.visibility === "hidden" || cs.display === "inline") return false;
  const filled = !isTransparent(cs.backgroundColor);
  const bordered = parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none" && !isTransparent(cs.borderTopColor);
  return filled || bordered || cs.backgroundImage !== "none";
}

function freeSlot(el: HTMLElement) {
  const a = getComputedStyle(el, "::after");
  const b = getComputedStyle(el, "::before");
  if (a.content === "none" || a.content === "") return { slot: "after", used: b };
  if (b.content === "none" || b.content === "") return { slot: "before", used: a };
  return null;
}

function apply(el: HTMLElement) {
  if (el.dataset.snowcap !== undefined || el.dataset.snowcapSkip !== undefined) return;
  if (el.closest(SKIP)) return;
  // one cap per button: skip if a parent/child already has one
  if (el.parentElement?.closest("[data-snowcap]") || el.querySelector("[data-snowcap]")) return;
  const cs = getComputedStyle(el);
  if (!looksLikeButton(el, cs)) return;
  const clips = cs.overflow === "hidden" || cs.overflowY === "hidden" || cs.overflow === "clip";
  if (clips) {
    // the button clips its overflow (snow would sit inside the border) — put the snow on
    // the plain link/button wrapped around it instead, if there is one
    const host = el.parentElement;
    if (
      host &&
      host.matches("a, button") &&
      host.children.length === 1 &&
      getComputedStyle(host).display === "inline" &&
      !host.closest(SKIP) &&
      freeSlot(host)
    ) {
      const hs = freeSlot(host)!;
      host.dataset.snowcapIb = "";
      const key = (host.textContent || "").trim();
      host.dataset.snowcap = hs.slot + "-" + SHAPES[hash(key) % SHAPES.length];
      return;
    }
  }
  const free = freeSlot(el);
  if (!free) return;
  if (cs.position === "static") {
    // only make it a positioning box if nothing inside relies on an outer one
    if (free.used.position === "absolute" || free.used.position === "fixed") return;
    for (const c of Array.from(el.querySelectorAll<HTMLElement>("*")))
      if (getComputedStyle(c).position === "absolute") {
        el.dataset.snowcapSkip = "";
        return;
      }
    el.dataset.snowcapRel = "";
  }
  if (clips) el.dataset.snowcapIn = "";
  const key = (el.textContent || el.getAttribute("aria-label") || "").trim();
  el.dataset.snowcap = free.slot + "-" + SHAPES[hash(key) % SHAPES.length];
}

export function SnowCaps() {
  useEffect(() => {
    let t: ReturnType<typeof setTimeout> | undefined;
    const scan = () => {
      t = undefined;
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach(apply);
    };
    const later = () => {
      if (!t) t = setTimeout(scan, 300);
    };
    const first = setTimeout(scan, 600);
    const mo = new MutationObserver(later);
    mo.observe(document.body, { childList: true, subtree: true });
    addEventListener("resize", later);
    return () => {
      clearTimeout(first);
      if (t) clearTimeout(t);
      mo.disconnect();
      removeEventListener("resize", later);
      document
        .querySelectorAll<HTMLElement>("[data-snowcap],[data-snowcap-rel],[data-snowcap-skip],[data-snowcap-in],[data-snowcap-ib]")
        .forEach((el) => {
          delete el.dataset.snowcap;
          delete el.dataset.snowcapRel;
          delete el.dataset.snowcapSkip;
          delete el.dataset.snowcapIn;
          delete el.dataset.snowcapIb;
        });
    };
  }, []);
  return <style>{CSS}</style>;
}

/* soft lumpy drift with two little drips; stretched to the cap's width */
const DRIFT = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 22' preserveAspectRatio='none'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23fff'/%3E%3Cstop offset='.7' stop-color='%23fbf9f6'/%3E%3Cstop offset='1' stop-color='%23e2dbd2'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23g)' d='M2 9C2 5 7 3 12 4C16 1 24 0 30 3C36 0 46 0 52 3C58 0 70 1 76 4C82 1 94 1 100 4C108 2 117 4 118 9C119 13 114 13 110 13C104 13 102 14 100 17C99 20 96 20 95 17C93 13 88 13 80 13L52 13C46 13 44 14 43 18C42 22 38 22 37 18C36 14 33 13 26 13L10 13C5 13 2 12 2 9Z'/%3E%3C/svg%3E")`;

const CSS = `
[data-snowcap-rel]{position:relative}
[data-snowcap-ib]{display:inline-block;position:relative}
[data-snowcap^="after-"]::after,[data-snowcap^="before-"]::before{
  content:"";position:absolute;top:-5px;height:12px;pointer-events:none;z-index:3;
  background:${DRIFT} center/100% 100% no-repeat;
  filter:drop-shadow(0 1px 1px rgba(30,10,8,.28));
  transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
[data-snowcap-in][data-snowcap^="after-"]::after,[data-snowcap-in][data-snowcap^="before-"]::before{top:0;height:10px}
[data-snowcap="after-a"]::after,[data-snowcap="before-a"]::before{left:14%;width:30%}
[data-snowcap="after-b"]::after,[data-snowcap="before-b"]::before{right:12%;width:44%}
[data-snowcap="after-c"]::after,[data-snowcap="before-c"]::before{left:18%;width:52%}
[data-snowcap="after-d"]::after,[data-snowcap="before-d"]::before{right:16%;width:26%}
[data-snowcap^="after-"]:hover::after,[data-snowcap^="before-"]:hover::before{transform:translateY(-1px) scaleX(1.03)}
@media (prefers-reduced-motion:reduce){[data-snowcap]::after,[data-snowcap]::before{transition:none}}
@media print{[data-snowcap]::after,[data-snowcap]::before{display:none}}
`;
