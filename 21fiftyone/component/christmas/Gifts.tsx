"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { GiftBase, GiftLid, GIFT_PALETTES, XmasBug, XM } from "./art";
import { useFestive } from "./season";

const nextYear = () => {
  const d = new Date();
  return d.getMonth() === 0 ? d.getFullYear() : d.getFullYear() + 1;
};

/** What a gift says when it's opened. Edit freely. */
export const GIFT_LINES = [
  "Merry Christmas from all of us at 21Fiftyone",
  "Lights. Camera. Christmas.",
  `Here's to a cinematic ${nextYear()}`,
  "Moments find magic — season's greetings",
  "Every frame, a little more festive",
];

/* ───────────── one clickable gift box ───────────── */
export function Gift({
  palette = 0,
  size = 40,
  style,
  className = "",
  onOpen,
}: {
  palette?: number;
  size?: number;
  style?: CSSProperties;
  className?: string;
  onOpen?: () => void;
}) {
  const [open, setOpen] = useState(0);
  const p = GIFT_PALETTES[palette % GIFT_PALETTES.length];
  return (
    <button
      type="button"
      className={"xm-gift " + className + (open ? " is-open" : "")}
      style={{ ["--s" as string]: size + "px", ...style }}
      aria-label="Open a Christmas gift"
      onClick={() => {
        setOpen((n) => n + 1);
        onOpen?.();
      }}
      onAnimationEnd={(e) => {
        if (e.animationName === "xmLidPop") setOpen(0);
      }}
    >
      <span className="xm-gift-lidwrap" key={"l" + open}>
        <GiftLid p={p} />
      </span>
      <GiftBase p={p} />
      {open > 0 && (
        <span className="xm-sparks" key={"s" + open} aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <i key={i} style={{ ["--a" as string]: i * 45 + "deg" }} />
          ))}
        </span>
      )}
    </button>
  );
}

function useMessage() {
  const [msg, setMsg] = useState<{ text: string; n: number } | null>(null);
  const idx = useRef(-1);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  const say = useCallback(() => {
    idx.current = (idx.current + 1) % GIFT_LINES.length;
    setMsg((m) => ({ text: GIFT_LINES[idx.current], n: (m?.n ?? 0) + 1 }));
    clearTimeout(t.current);
    t.current = setTimeout(() => setMsg(null), 2800);
  }, []);
  return { msg, say };
}

/* ───────────── Hero: a small pile of gifts at the bottom ───────────── */
export function HeroGifts() {
  const { on } = useFestive();
  const { msg, say } = useMessage();
  if (!on) return null;
  return (
    <div className="xm-hero-gifts" data-no-snow>
      {msg && (
        <div className="xm-msg" key={msg.n} role="status">
          {msg.text}
        </div>
      )}
      <div className="xm-pile">
        <Gift palette={1} size={30} onOpen={say} className="xm-pop" style={{ animationDelay: ".2s" }} />
        <Gift palette={0} size={42} onOpen={say} className="xm-pop" style={{ animationDelay: ".05s" }} />
        <Gift palette={3} size={26} onOpen={say} className="xm-pop" style={{ animationDelay: ".35s" }} />
      </div>
    </div>
  );
}

/* ───────────── The ladybug lowers itself on a thread and drops off gifts ─────────────
   Put it as the LAST child of a section.
     <BugGiftDrop side="right" palette={0} />          section is position: relative
     <BugGiftDrop side="right" palette={0} inFlow />   any other section              */
type Phase = "wait" | "down" | "drop" | "wave" | "up" | "done";

export function BugGiftDrop({
  side = "right",
  inset = "7%",
  palette = 0,
  drop = 280,
  tone = "light",
  inFlow = false,
}: {
  /** which side of the section */
  side?: "left" | "right";
  /** distance from that side */
  inset?: string;
  /** gift colours: 0 red, 1 cream, 2 black, 3 green */
  palette?: number;
  /** how far the bug lowers itself (px) */
  drop?: number;
  /** "dark" for dark sections (gives the bug a cream head so it stays visible) */
  tone?: "light" | "dark";
  /** for sections that aren't position:relative — sits at the point where it's placed */
  inFlow?: boolean;
}) {
  const { on, reduced } = useFestive();
  const ref = useRef<HTMLDivElement>(null);
  const [phase_, setPhase] = useState<Phase>("wait");
  const phase: Phase = reduced ? "done" : phase_;
  const { msg, say } = useMessage();

  useEffect(() => {
    if (!on) return;
    const el = ref.current;
    if (!el) return;
    if (reduced) return; // reduced motion: gifts are simply there, no bug
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const seq: [Phase, number][] = [
          ["down", 150],
          ["drop", 2700],
          ["wave", 3350],
          ["up", 5000],
          ["done", 7000],
        ];
        seq.forEach(([p, ms]) => timers.push(setTimeout(() => setPhase(p), ms)));
      },
      { threshold: 0.65 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [on, reduced]);

  if (!on) return null;
  const pile = phase === "drop" || phase === "wave" || phase === "up" || phase === "done";
  // on dark sections skip the black box so every gift stays visible
  const pool = GIFT_PALETTES.map((_, i) => i).filter((i) => i !== palette && !(tone === "dark" && i === 2));
  const p2 = pool[0];
  const p3 = pool[1];

  const drop_ = (
    <div
      ref={ref}
      className={`xm-bgd is-${side} phase-${phase}`}
      style={{ [side]: inset, height: drop, ["--down" as string]: drop - 172 + "px" }}
      data-no-snow
    >
      <div className="xm-bgd-rigbox" aria-hidden="true">
        <div className="xm-bgd-rig">
          <span className="xm-bgd-thread" />
          <div className="xm-bgd-swing">
            <XmasBug className="xm-bgd-bug" head={tone === "dark" ? XM.cream : XM.ink} />
            {!pile && (
              <div className="xm-bgd-carry">
                <span className="xm-bgd-ribbon" />
                <div className="xm-gift-static" style={{ ["--s" as string]: "40px" }}>
                  <span className="xm-gift-lidwrap">
                    <GiftLid p={GIFT_PALETTES[palette % GIFT_PALETTES.length]} />
                  </span>
                  <GiftBase p={GIFT_PALETTES[palette % GIFT_PALETTES.length]} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {msg && (
        <div className="xm-msg" key={msg.n} role="status">
          {msg.text}
        </div>
      )}
      {pile && (
        <div className="xm-pile">
          <Gift palette={p2} size={28} onOpen={say} className="xm-pop" style={{ animationDelay: ".55s" }} />
          <Gift palette={palette} size={40} onOpen={say} className={phase === "done" && reduced ? "" : "xm-fall"} />
          <Gift palette={p3} size={24} onOpen={say} className="xm-pop" style={{ animationDelay: ".8s" }} />
        </div>
      )}
    </div>
  );
  return inFlow ? <div className="xm-bgd-anchor">{drop_}</div> : drop_;
}
