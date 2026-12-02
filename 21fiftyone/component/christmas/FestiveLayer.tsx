"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { setFestiveEnabled, setFestiveForced, useFestive } from "./season";
import { playCarol, stopCarol, useCarolPlaying } from "./music";
import { burst, countdownText, CursorSparkles } from "./Extras";
import { XmasBug, XM } from "./art";
import { SnowCaps } from "./SnowCaps";
import { XMAS_CSS } from "./styles";

type Props = {
  /** show outside the 25 Nov – 6 Jan window (for testing) */
  force?: boolean;
  /** falling snow */
  snow?: boolean;
  /** snowflakes per 10,000 px² of screen (capped at 150) */
  density?: number;
  /** string of fairy lights across the top of the page */
  lights?: boolean;
  /** Santa's sleigh flying across now and then */
  santa?: boolean;
  /** seconds between sleigh flights (min 20). Only flies near the top of a page. */
  santaEvery?: number;
  /** snow resting on buttons */
  snowCaps?: boolean;
  /** snowy edge along the top of the footer */
  snowyFooter?: boolean;
  /** the Snow / Carol buttons, bottom-right */
  toggle?: boolean;
  /** the carol on/off button (music never starts by itself) */
  music?: boolean;
  /** gold sparkles trailing the mouse */
  sparkles?: boolean;
};

export default function FestiveLayer({
  force = false,
  snow = true,
  density = 0.075,
  lights = true,
  santa = true,
  santaEvery = 45,
  snowCaps = true,
  snowyFooter = true,
  toggle = true,
  music = true,
  sparkles = true,
}: Props) {
  const { season, on, reduced } = useFestive();

  useEffect(() => {
    setFestiveForced(force);
  }, [force]);

  if (!season) return null;
  return (
    <>
      <style>{XMAS_CSS}</style>
      {on && lights && <FairyLights still={reduced} />}
      {on && snow && !reduced && <Snowfall density={density} />}
      {on && santa && !reduced && <SantaFlights every={santaEvery} />}
      {on && snowCaps && <SnowCaps />}
      {on && snowyFooter && <SnowyFooter />}
      {on && sparkles && !reduced && <CursorSparkles />}
      {(toggle || music) && <ControlDock snow={toggle} music={music} />}
    </>
  );
}

/* ───────────────────────── Snow ───────────────────────── */
type Flake = { x: number; y: number; r: number; z: number; vy: number; sw: number; ss: number; a: number };

function Snowfall({ density }: { density: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;

    // one soft flake sprite, scaled per flake (cheap and smooth)
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sx = sprite.getContext("2d")!;
    const g = sx.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.45, "rgba(255,255,255,.92)");
    g.addColorStop(0.62, "rgba(236,230,224,.55)");
    g.addColorStop(0.8, "rgba(150,140,132,.12)");
    g.addColorStop(1, "rgba(150,140,132,0)");
    sx.fillStyle = g;
    sx.fillRect(0, 0, 64, 64);

    let w = 0, h = 0, raf = 0, last = performance.now();
    let wind = 0, targetWind = 0;
    let flakes: Flake[] = [];

    const make = (anywhere: boolean): Flake => {
      const z = Math.random();
      const bokeh = Math.random() < 0.035; // a few big soft out-of-focus flakes, like on camera
      const r = bokeh ? 6 + Math.random() * 6 : 0.9 + z * z * 2.9;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -12 - Math.random() * 40,
        r,
        z: bokeh ? 1.2 : z,
        vy: bokeh ? 0.9 : 0.28 + z * 0.95,
        sw: Math.random() * Math.PI * 2,
        ss: 0.006 + Math.random() * 0.014,
        a: bokeh ? 0.16 : 0.45 + z * 0.5,
      };
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = innerWidth;
      h = innerHeight;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(150, Math.round(((w * h) / 10000) * density));
      while (flakes.length < count) flakes.push(make(true));
      flakes = flakes.slice(0, count);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      wind += (targetWind - wind) * 0.02;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.sw += f.ss * dt;
        f.y += f.vy * dt;
        f.x += (Math.sin(f.sw) * 0.35 + wind * (0.4 + f.z)) * dt;
        if (f.y > h + 14) {
          if ((f as Flake & { temp?: boolean }).temp) {
            f.r = 0;
            continue;
          }
          Object.assign(f, make(false));
        }
        if (f.x > w + 14) f.x = -14;
        else if (f.x < -14) f.x = w + 14;
        const d = f.r * 2.6;
        ctx.globalAlpha = f.a;
        ctx.drawImage(sprite, f.x - d / 2, f.y - d / 2, d, d);
      }
      ctx.globalAlpha = 1;
      if (flakes.some((f) => f.r === 0)) flakes = flakes.filter((f) => f.r !== 0);
    };

    const onMove = (e: PointerEvent) => {
      targetWind = (e.clientX / w - 0.5) * 0.9;
    };
    const onFlurry = () => {
      for (let i = 0; i < 45; i++) {
        const f = make(false);
        f.y = -10 - Math.random() * h * 0.5;
        f.vy *= 1.5;
        (f as Flake & { temp?: boolean }).temp = true;
        flakes.push(f);
      }
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    raf = requestAnimationFrame(tick);
    addEventListener("resize", resize);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("xm:flurry", onFlurry);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      removeEventListener("xm:flurry", onFlurry);
      cancelAnimationFrame(raf);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density]);

  return <canvas ref={ref} className="xm-snow" aria-hidden="true" />;
}

/* ───────────────────────── Fairy lights ───────────────────────── */
const BULB_COLORS = ["#ff5a4a", "#ffd27a", "#fff3dc", "#ffd27a", "#ff5a4a", "#fff3dc"];

function FairyLights({ still }: { still: boolean }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const set = () => setW(document.documentElement.clientWidth);
    set();
    addEventListener("resize", set);
    return () => removeEventListener("resize", set);
  }, []);
  if (!w) return null;

  const swagW = w < 640 ? 150 : w < 1100 ? 220 : 280;
  const swags = Math.max(2, Math.round(w / swagW));
  const sw = w / swags;
  const sag = w < 640 ? 18 : 28;
  const top = 2;
  const perSwag = w < 640 ? 5 : 7;

  let d = "";
  const bulbs: { x: number; y: number; rot: number; i: number }[] = [];
  const stars: number[] = [];
  let i = 0;
  for (let s = 0; s < swags; s++) {
    const x0 = s * sw, x1 = x0 + sw, cx = x0 + sw / 2, cy = top + sag * 2;
    d += `M${x0} ${top} Q${cx} ${cy} ${x1} ${top} `;
    for (let k = 1; k <= perSwag; k++) {
      const t = k / (perSwag + 1);
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * cy + t * t * top;
      const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx);
      const dy = 2 * (1 - t) * (cy - top) + 2 * t * (top - cy);
      bulbs.push({ x, y, rot: (Math.atan2(dy, dx) * 180) / Math.PI, i: i++ });
    }
    if (s > 0 && s % 2 === 0) stars.push(x0);
  }

  return (
    <div className={"xm-lights" + (still ? " is-still" : "")} aria-hidden="true">
      <svg width={w} height={sag + 60} viewBox={`0 0 ${w} ${sag + 60}`}>
        <path d={d} stroke="#2b2522" strokeWidth="1.4" fill="none" opacity=".85" />
        {stars.map((x) => (
          <g key={x} className="xm-star" transform={`translate(${x} ${top})`}>
            <line x1="0" y1="0" x2="0" y2={sag + 14} stroke={XM.gold} strokeWidth=".8" opacity=".7" />
            <path
              transform={`translate(0 ${sag + 22}) scale(.8)`}
              d="M0 -10 L2.6 -3.2 L9.5 -3.1 L4 1.2 L6 8.1 L0 4 L-6 8.1 L-4 1.2 L-9.5 -3.1 L-2.6 -3.2Z"
              fill={XM.goldLight}
            />
          </g>
        ))}
        {bulbs.map((b) => {
          const color = BULB_COLORS[b.i % BULB_COLORS.length];
          return (
            <g key={b.i} transform={`translate(${b.x} ${b.y}) rotate(${b.rot})`}>
              <g transform="rotate(90)">
                <rect x="-2.2" y="-1" width="4.4" height="4" rx="1" fill="#3a332e" />
                <ellipse
                  className="xm-bulb"
                  cx="0"
                  cy="8"
                  rx="3.6"
                  ry="5.6"
                  fill={color}
                  style={{
                    color,
                    animationDuration: `${2.2 + ((b.i * 37) % 23) / 10}s`,
                    animationDelay: `${-((b.i * 53) % 31) / 10}s`,
                  }}
                />
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ───────────────────────── Santa's sleigh ───────────────────────── */
const SLEIGH_SRC = "/xmas/santa-sleigh.webp";

function SantaFlights({ every }: { every: number }) {
  const [flight, setFlight] = useState(0);
  useEffect(() => {
    const gap = Math.max(20, every) * 1000;
    // fly only while the visitor is near the top of the page, so Santa never covers what they're reading
    const go = () => {
      if (!document.hidden && scrollY < innerHeight * 0.6) setFlight((n) => n + 1);
    };
    const first = setTimeout(go, 4500);
    const id = setInterval(go, gap);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [every]);
  // the image is loaded (hidden) right away so it's ready for the first flight
  // eslint-disable-next-line @next/next/no-img-element -- animated WebP, served as-is
  if (!flight) return <img src={SLEIGH_SRC} alt="" aria-hidden="true" className="xm-preload" />;
  return (
    <div key={flight} className={"xm-flight" + (flight % 2 ? "" : " is-high")} aria-hidden="true">
      <div className="xm-flight-bob">
        <div className="xm-trail">
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} style={{ ["--i" as string]: i }} />
          ))}
        </div>
        <div className="xm-sleigh">
          {/* Santa, the sleigh and the reindeer, cut out of the video (24 fps loop, transparent) */}
          {/* eslint-disable-next-line @next/next/no-img-element -- animated WebP, served as-is */}
          <img src={SLEIGH_SRC} alt="" className="xm-sleigh-img" width={760} height={236} draggable={false} />
          {/* the 21Fiftyone ladybug riding on the back of the sleigh */}
          <XmasBug className="xm-sleigh-bug" />
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Snow on the footer ───────────────────────── */
function SnowyFooter() {
  const [hosts, setHosts] = useState<HTMLElement[]>([]);
  useEffect(() => {
    const find = () => {
      const els = Array.from(document.querySelectorAll<HTMLElement>(".ft-footer"));
      setHosts((prev) => (prev.length === els.length && prev.every((p, i) => p === els[i]) ? prev : els));
    };
    find();
    const t = setTimeout(find, 1200);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      {hosts.map((el, i) => createPortal(<div className="xm-footer-snow" aria-hidden="true" />, el, "fs" + i))}
    </>
  );
}

/* ───────────────────────── Snow + Carol buttons ───────────────────────── */
function ControlDock({ snow, music }: { snow: boolean; music: boolean }) {
  const { on } = useFestive();
  const [label] = useState(() => countdownText());
  return (
    <div className="xm-dock" data-no-snow>
      {on && <span className="xm-countdown">{label}</span>}
      {music && <CarolButton />}
      {snow && <SnowToggle />}
    </div>
  );
}

function SnowToggle() {
  const { enabled } = useFestive();
  const lastBurst = useRef(0);
  const flurry = (el: HTMLElement) => {
    const now = performance.now();
    if (now - lastBurst.current < 700) return;
    lastBurst.current = now;
    burst(el, "snow");
    dispatchEvent(new Event("xm:flurry"));
  };
  return (
    <button
      type="button"
      className={"xm-toggle" + (enabled ? " is-on" : "")}
      onClick={(e) => {
        setFestiveEnabled(!enabled);
        if (!enabled) burst(e.currentTarget, "snow", 26);
      }}
      onPointerEnter={(e) => {
        if (enabled && e.pointerType === "mouse") flurry(e.currentTarget);
      }}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn Christmas effects off" : "Turn Christmas effects on"}
      title={enabled ? "Christmas effects: on" : "Christmas effects: off"}
    >
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" className="xm-toggle-flake">
        <path
          d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M12 2l-2.5 2.5M12 2l2.5 2.5M12 22l-2.5-2.5M12 22l2.5-2.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span className="xm-toggle-label">Snow</span>
      <span className="xm-toggle-track">
        <span className="xm-toggle-thumb" />
      </span>
    </button>
  );
}

function CarolButton() {
  const playing = useCarolPlaying();
  const lastBurst = useRef(0);
  return (
    <button
      type="button"
      className={"xm-toggle xm-carol" + (playing ? " is-on" : "")}
      onClick={(e) => {
        if (playing) stopCarol();
        else {
          playCarol();
          burst(e.currentTarget, "notes", 9);
        }
      }}
      onPointerEnter={(e) => {
        const now = performance.now();
        if (e.pointerType !== "mouse" || now - lastBurst.current < 900) return;
        lastBurst.current = now;
        burst(e.currentTarget, "notes", 4);
      }}
      aria-pressed={playing}
      aria-label={playing ? "Stop the Christmas carol" : "Play a Christmas carol"}
      title={playing ? "Carol: on" : "Carol: off"}
    >
      <span className="xm-eq" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="xm-toggle-label">Carol</span>
      <span className="xm-toggle-track">
        <span className="xm-toggle-thumb" />
      </span>
    </button>
  );
}
