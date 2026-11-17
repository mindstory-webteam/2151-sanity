import type { Metadata } from "next";
import Link from "next/link";
import FloatingNavbar from "@/component/Floatingnavbar";
import Footer from "@/component/Footer";
import BreakTheMold from "@/component/Breakthemold";
import LocationFx from "@/component/location/LocationFx";
import { LOCATIONS } from "@/lib/locations";
import "./locations.css";

export const metadata: Metadata = {
  title: "Video Production Across Kerala — Locations | 21Fiftyone",
  description:
    "21Fiftyone produces ad films, corporate videos, reels and events across Kerala — Palakkad, Thrissur, Calicut (Kozhikode), Ernakulam (Kochi) and Trivandrum.",
  alternates: { canonical: "/locations" },
};

export default function LocationsHub() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <FloatingNavbar />
      <main className="lc">
        <LocationFx />

        <section className="lc-hub-hero" data-nav-theme="dark">
          <span className="lc-eyebrow" data-rv>Locations · Kerala</span>
          <h1 className="lc-display" data-rv>
            Five cities. <span className="lc-accent" style={{ textTransform: "none" }}>One crew.</span>
          </h1>
          <p data-rv>
            From our studio in Kozhikode we plan, shoot and deliver films across Kerala. Pick your city to see
            what we make there, where we shoot and how we work.
          </p>
        </section>

        <div className="lc-hub-grid" data-nav-theme="dark">
          {LOCATIONS.map((l, i) => (
            <Link key={l.slug} href={`/locations/${l.slug}`} className="lc-hub-card" data-rv>
              <video src={l.heroVideo} poster={l.heroPoster} data-autoplay muted loop playsInline preload="none" aria-hidden />
              <div>
                <span className="lc-eyebrow">{String(i + 1).padStart(2, "0")} · {l.district}</span>
                <span className="lc-display" style={{ marginTop: 12 }}>{l.name}</span>
                <div className="lc-hub-meta">
                  <span lang="ml">{l.malayalam}</span>
                  <span>{l.tagline}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <BreakTheMold />
      <Footer />
    </div>
  );
}
