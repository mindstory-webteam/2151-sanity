"use client";

import { SantaHat } from "./art";
import { useFestive } from "./season";

/**
 * A tiny Santa hat for the ladybug in the 21Fiftyone wordmark.
 * Place inside a position:relative wrapper around the logo <img>.
 */
export default function LogoHat() {
  const { on } = useFestive();
  if (!on) return null;
  return (
    <SantaHat
      className="xm-logo-hat"
      style={{
        position: "absolute",
        left: "62.2%",
        top: "-26%",
        width: "13%",
        height: "auto",
        transform: "rotate(-24deg)",
        pointerEvents: "none",
        filter: "drop-shadow(0 1px 1px rgba(0,0,0,.25))",
      }}
    />
  );
}
