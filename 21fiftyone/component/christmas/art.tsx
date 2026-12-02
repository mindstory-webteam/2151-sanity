/* Hand-drawn SVG art for the Christmas layer. No images, nothing to download. */

import type { CSSProperties } from "react";

export const XM = {
  red: "#c8372d",
  redDeep: "#8f1f17",
  cream: "#f2ede6",
  snow: "#ffffff",
  gold: "#d9a84e",
  goldLight: "#f3cf7a",
  ink: "#151313",
};

/* ───────────── Santa hat ───────────── */
export function SantaHat({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 44 34" className={className} style={style} aria-hidden="true">
      <path
        d="M6 25C8 13 16 4.5 27 4c6-.3 10 3.2 10.4 8.6-2.6-2.3-6.4-2.6-8.6-.4-1.7 1.7-1.5 4.6.6 13.6Z"
        fill={XM.red}
      />
      <path d="M27 4c6-.3 10 3.2 10.4 8.6-1.5-1.3-3.2-2-5-2.1C31.8 7.6 29.8 5.4 27 4Z" fill={XM.redDeep} opacity=".55" />
      <rect x="3" y="22.5" width="31" height="9" rx="4.5" fill={XM.snow} />
      <rect x="3" y="22.5" width="31" height="3.4" rx="1.7" fill="#fff" opacity=".9" />
      <circle cx="37.6" cy="13.4" r="4.6" fill={XM.snow} />
      <path d="M5 30c8 1.4 19 1.4 28 0" stroke="#e3dbd2" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ───────────── The 21Fiftyone ladybug, in a Santa hat ─────────────
   Paths are the brand bug from the hero, drawn head-up. */
export function XmasBug({
  className,
  style,
  head = XM.ink,
  hat = true,
}: {
  className?: string;
  style?: CSSProperties;
  head?: string;
  hat?: boolean;
}) {
  return (
    <svg viewBox="78 50 80 110" className={className} style={style} aria-hidden="true">
      {/* head + antennae */}
      <path
        d="M118.5,73.16c2.04,0,4,.42,5.8,1.2.64.28,1.38.03,1.73-.58.48-.86,1.17-1.6,2.04-2.13.92-.57,1.96-.87,3-.89.13,0,.27,0,.41,0,.46.02.87-.07,1.28-.29.28-.15.6-.24.94-.24,1.1,0,1.99.88,2,1.99s-.89,1.99-1.99,1.99c-.77,0-1.44-.43-1.77-1.07-.28-.53-.83-.81-1.42-.72-.56.09-1.09.29-1.59.59-.67.41-1.19.99-1.54,1.66,0,.01-.01.02-.02.04-.3.59-.14,1.28.37,1.69,2.94,2.31,5.03,5.65,5.63,9.34.27,1.68-1.22,2.99-2.78,2.34-3.73-1.57-7.79-2.43-12.05-2.42s-8.32.9-12.03,2.49c-1.57.67-3.06-.64-2.8-2.32.57-3.69,2.65-7.05,5.57-9.37.51-.41.66-1.11.36-1.69,0-.01-.01-.02-.02-.04-.35-.67-.88-1.24-1.55-1.65-.49-.3-1.04-.5-1.59-.58-.59-.09-1.14.19-1.41.72-.33.64-1,1.07-1.76,1.08-1.1,0-1.99-.88-1.99-1.98s.88-1.99,1.98-2c.34,0,.66.08.94.23.41.22.82.31,1.28.28.14,0,.28-.01.41,0,1.04.02,2.08.31,3.01.87.87.53,1.57,1.27,2.06,2.12.35.61,1.09.85,1.73.57,1.79-.79,3.76-1.23,5.79-1.24h0Z"
        fill={head}
      />
      {/* wing cases */}
      <path
        d="M119.58,90.1c0-.6.23-1.12.67-1.52.45-.4.98-.58,1.58-.52,16.27,1.68,29.01,16.13,29.06,33.74.06,17.62-12.59,32.14-28.84,33.93Z"
        fill="#e41e26"
      />
      <path
        d="M115.49,155.76c-16.27-1.68-29.01-16.13-29.06-33.74-.06-17.62,12.59-32.14,28.84-33.93.6-.06,1.13.11,1.58.51.45.4.68.92.68,1.52l.13,39.47c0,1.28,2.05,1.27,2.04,0l-.13-39.47c0-.6.23-1.12.67-1.52.45-.4.98-.58,1.58-.52,16.27,1.68,29.01,16.13,29.06,33.74.06,17.62-12.59,32.14-28.84,33.93Z"
        fill="#e41e26"
      />
      {/* shine */}
      <path d="M95 108c3-8 9-13 15-15" stroke="#fff" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* spots */}
      <g fill="#111">
        <circle cx="108.5" cy="107.6" r="6.3" />
        <circle cx="128.7" cy="107.6" r="6.3" />
        <circle cx="135" cy="126.7" r="6.3" />
        <circle cx="118.7" cy="138.6" r="6.3" />
        <circle cx="102.3" cy="126.8" r="6.3" />
      </g>
      {hat && (
        <g transform="translate(101 52) rotate(-8 18 20)">
          <SantaHatPaths />
        </g>
      )}
    </svg>
  );
}

function SantaHatPaths() {
  return (
    <g transform="scale(.82)">
      <path d="M6 25C8 13 16 4.5 27 4c6-.3 10 3.2 10.4 8.6-2.6-2.3-6.4-2.6-8.6-.4-1.7 1.7-1.5 4.6.6 13.6Z" fill={XM.red} />
      <path d="M27 4c6-.3 10 3.2 10.4 8.6-1.5-1.3-3.2-2-5-2.1C31.8 7.6 29.8 5.4 27 4Z" fill={XM.redDeep} opacity=".55" />
      <rect x="3" y="22.5" width="31" height="9" rx="4.5" fill="#fff" />
      <circle className="xm-pompom" cx="37.6" cy="13.4" r="4.6" fill="#fff" />
    </g>
  );
}

/* ───────────── Gift box (lid is separate so it can pop) ───────────── */
export const GIFT_PALETTES = [
  { box: XM.red, shade: XM.redDeep, ribbon: XM.goldLight },
  { box: XM.cream, shade: "#d8cfc3", ribbon: XM.red },
  { box: "#1d1a1a", shade: "#0d0c0c", ribbon: XM.gold },
  { box: "#2f5a46", shade: "#1f3d30", ribbon: XM.cream },
];

export function GiftBase({ p }: { p: (typeof GIFT_PALETTES)[number] }) {
  return (
    <svg viewBox="0 0 40 30" className="xm-gift-base" aria-hidden="true">
      <rect x="3" y="0" width="34" height="30" rx="2.5" fill={p.box} />
      <rect x="3" y="0" width="34" height="5" fill={p.shade} opacity=".55" />
      <rect x="17" y="0" width="6" height="30" fill={p.ribbon} />
      <rect x="31" y="0" width="6" height="30" rx="2.5" fill="#000" opacity=".12" />
    </svg>
  );
}

export function GiftLid({ p }: { p: (typeof GIFT_PALETTES)[number] }) {
  return (
    <svg viewBox="0 0 44 22" className="xm-gift-lid" aria-hidden="true">
      {/* bow */}
      <path d="M22 11C17 1 8 2 9 7.5 10 12 18 11.5 22 11Z" fill={p.ribbon} />
      <path d="M22 11C27 1 36 2 35 7.5 34 12 26 11.5 22 11Z" fill={p.ribbon} />
      <path d="M22 11C19 7 13 6 13 8.5 13 10.5 18 11 22 11ZM22 11C25 7 31 6 31 8.5 31 10.5 26 11 22 11Z" fill="#000" opacity=".14" />
      <rect x="1" y="11" width="42" height="9" rx="2.5" fill={p.box} />
      <rect x="1" y="17" width="42" height="3" rx="1.5" fill={p.shade} opacity=".6" />
      <rect x="19" y="11" width="6" height="9" fill={p.ribbon} />
      <circle cx="22" cy="11" r="2.6" fill={p.ribbon} />
    </svg>
  );
}
