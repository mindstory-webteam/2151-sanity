"use client";

/* Tiny client helper for the location pages:
   • scroll-reveal for any [data-rv] element (adds .in)
   • hover-to-play for service-row videos ([data-hover-video])
   Content is fully visible without JS — the .lc-js class is only added here. */

import { useEffect } from "react";

export default function LocationFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".lc");
    if (!root) return;
    root.classList.add("lc-js");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    root.querySelectorAll("[data-rv]").forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(el);
    });

    const cleanups: (() => void)[] = [];
    root.querySelectorAll<HTMLElement>("[data-hover-video]").forEach((row) => {
      const v = row.querySelector("video");
      if (!v) return;
      const on = () => { v.play().catch(() => {}); };
      const off = () => { v.pause(); };
      row.addEventListener("mouseenter", on);
      row.addEventListener("mouseleave", off);
      cleanups.push(() => {
        row.removeEventListener("mouseenter", on);
        row.removeEventListener("mouseleave", off);
      });
    });

    return () => {
      io.disconnect();
      cleanups.forEach((c) => c());
    };
  }, []);

  return null;
}
