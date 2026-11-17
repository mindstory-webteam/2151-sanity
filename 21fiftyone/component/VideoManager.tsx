"use client";

/* ─────────────────────────────────────────────────────────────
   VIDEO MANAGER — site-wide performance helper.
   • Only videos that are on (or near) the screen are allowed to play.
     Anything that starts playing off-screen (autoplay, component code)
     is paused and automatically resumed when scrolled back into view.
   • <video data-autoplay preload="none"> = lazy autoplay: nothing is
     downloaded until the video is near the viewport.
   • Pauses everything while the browser tab is hidden.
   Fewer simultaneous decoders = smoother scrolling, less data & battery.
───────────────────────────────────────────────────────────── */

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function VideoManager() {
  const pathname = usePathname();

  useEffect(() => {
    const visible = new WeakMap<HTMLVideoElement, boolean>();
    const pausedByUs = new WeakSet<HTMLVideoElement>();
    const watched = new WeakSet<HTMLVideoElement>();
    const isLazy = (v: HTMLVideoElement) => v.dataset.autoplay !== undefined;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          visible.set(v, e.isIntersecting);
          if (e.isIntersecting) {
            if (isLazy(v) && v.preload === "none") v.preload = "auto";
            if (pausedByUs.has(v) || (isLazy(v) && v.paused)) {
              pausedByUs.delete(v);
              v.play().catch(() => {});
            }
          } else if (!v.paused) {
            v.pause();
            pausedByUs.add(v);
          }
        });
      },
      { rootMargin: "150px 0px" }
    );

    // a video that starts while off-screen is paused immediately and queued to resume
    const onPlay = (ev: Event) => {
      const v = ev.target as HTMLVideoElement;
      if (visible.get(v) === false || document.hidden) {
        v.pause();
        pausedByUs.add(v);
      }
    };

    const scan = () => {
      document.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
        if (watched.has(v)) return;
        watched.add(v);
        if (v.autoplay || isLazy(v)) v.muted = true;
        v.playsInline = true;
        v.addEventListener("play", onPlay);
        io.observe(v);
      });
    };
    scan();

    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    const onVis = () => {
      document.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
        if (document.hidden) {
          if (!v.paused) { v.pause(); pausedByUs.add(v); }
        } else if (pausedByUs.has(v) && visible.get(v)) {
          pausedByUs.delete(v);
          v.play().catch(() => {});
        }
      });
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
      document.querySelectorAll<HTMLVideoElement>("video").forEach((v) => v.removeEventListener("play", onPlay));
    };
  }, [pathname]);

  return null;
}
