import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FloatingNavbar from "@/component/Floatingnavbar";
import Footer from "@/component/Footer";
import BreakTheMold from "@/component/Breakthemold";
import LocationFx from "@/component/location/LocationFx";
import {
  LOCATIONS, SERVICES, PROCESS, getLocation,
  SITE_URL, PHONE, PHONE_HREF, EMAIL,
} from "@/lib/locations";
import "../locations.css";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false; // only the 5 cities below exist

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const loc = getLocation(city);
  if (!loc) return {};
  const url = `/locations/${loc.slug}`;
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    keywords: [
      `video production company in ${loc.name}`,
      `video production ${loc.altName ?? loc.name}`,
      `ad film makers ${loc.name}`,
      `corporate video ${loc.name}`,
      `reels production ${loc.name}`,
      `commercial production ${loc.name} Kerala`,
    ],
    alternates: { canonical: url },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url,
      images: [{ url: loc.heroPoster }],
    },
  };
}

const Arrow = () => (
  <svg className="lc-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default async function LocationPage({ params }: Props) {
  const { city } = await params;
  const loc = getLocation(city);
  if (!loc) notFound();

  const others = LOCATIONS.filter((l) => l.slug !== loc.slug);
  const url = `${SITE_URL}/locations/${loc.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${url}#business`,
        name: "21Fiftyone",
        description: loc.metaDescription,
        url,
        image: `${SITE_URL}${loc.heroPoster}`,
        telephone: PHONE.replace(/\s/g, ""),
        email: EMAIL,
        address: {
          "@type": "PostalAddress",
          streetAddress: "7th Floor, Tower 2, Regus, HiLITE Business Park, Pantheeramkavu",
          addressLocality: "Kozhikode",
          postalCode: "673014",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        areaServed: { "@type": "City", name: loc.altName ? `${loc.name} (${loc.altName})` : loc.name },
        geo: { "@type": "GeoCoordinates", latitude: loc.coords.lat, longitude: loc.coords.lng },
        makesOffer: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${s.title} in ${loc.name}` } })),
      },
      {
        "@type": "FAQPage",
        mainEntity: loc.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_URL}/locations` },
          { "@type": "ListItem", position: 3, name: loc.name, item: url },
        ],
      },
    ],
  };

  const lat = `${Math.abs(loc.coords.lat).toFixed(4)}° N`;
  const lng = `${Math.abs(loc.coords.lng).toFixed(4)}° E`;

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FloatingNavbar />

      <main className="lc">
        <LocationFx />

        {/* ═══ HERO ═══ */}
        <section className="lc-hero" data-nav-theme="dark">
          <div className="lc-hero-media" aria-hidden>
            <video src={loc.heroVideo} poster={loc.heroPoster} autoPlay muted loop playsInline preload="auto" />
          </div>
          <div className="lc-hero-shade" />
          <div className="lc-grain" />
          <div className="lc-hero-ml" aria-hidden lang="ml">{loc.malayalam}</div>

          <div className="lc-hero-inner">
            <span className="lc-eyebrow" data-rv>Video Production · {loc.district}, Kerala</span>
            <h1>
              <span className="lc-display lc-hero-l1" data-rv>Video Production in</span>
              <span className="lc-accent lc-hero-l2" data-rv>{loc.name}.</span>
            </h1>

            <div className="lc-hero-row">
              <div data-rv>
                <p className="lc-hero-sub">
                  {loc.tagline} Commercials, corporate films, reels and AI-powered production —
                  crafted by 21Fiftyone for brands in {loc.altName ? `${loc.name} (${loc.altName})` : loc.name}.
                </p>
                <div className="lc-hero-ctas">
                  <Link href="/contact" className="lc-btn lc-btn-red">Get a quote <Arrow /></Link>
                  <Link href="/studio" className="lc-btn lc-btn-ghost">View our work</Link>
                </div>
              </div>

              <dl className="lc-hero-card" data-rv>
                <div><dt>Location</dt><dd>{loc.name}, KL</dd></div>
                <div><dt>Coordinates</dt><dd>{lat} · {lng}</dd></div>
                <div><dt>Studio</dt><dd>Kozhikode HQ</dd></div>
                <div><dt>Call</dt><dd><a href={PHONE_HREF} style={{ color: "inherit", textDecoration: "none" }}>{PHONE}</a></dd></div>
              </dl>
            </div>
          </div>

          <nav className="lc-switch" aria-label="Choose a location">
            {LOCATIONS.map((l, i) => (
              <Link key={l.slug} href={`/locations/${l.slug}`} aria-current={l.slug === loc.slug ? "page" : undefined}>
                <span>{String(i + 1).padStart(2, "0")}</span>{l.name}
              </Link>
            ))}
          </nav>
        </section>

        {/* ═══ MARQUEE ═══ */}
        <div className="lc-marquee" aria-hidden>
          {[0, 1].map((k) => (
            <div className="lc-marquee-track" key={k}>
              {SERVICES.map((s) => <span key={s.title}>{s.title}</span>)}
              <span>{loc.name}</span>
            </div>
          ))}
        </div>

        {/* ═══ INTRO ═══ */}
        <section className="lc-section" data-nav-theme="cream">
          <div className="lc-intro">
            <div data-rv>
              <span className="lc-eyebrow">21Fiftyone × {loc.name}</span>
              <h2 className="lc-display lc-intro-statement">
                {loc.statement.split(" — ")[0]}
                {loc.statement.includes(" — ") && <> — <em>{loc.statement.split(" — ")[1]}</em></>}
              </h2>
            </div>
            <div data-rv>
              <p>{loc.intro}</p>
              <dl className="lc-hl">
                {loc.highlights.map((h) => (
                  <div key={h.k}><dt>{h.k}</dt><dd>{h.v}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ═══ SERVICES ═══ */}
        <section className="lc-section lc-dark" data-nav-theme="dark">
          <div className="lc-svc-head" data-rv>
            <div>
              <span className="lc-eyebrow">What we make in {loc.name}</span>
              <h2 className="lc-display lc-h2" style={{ marginTop: 18 }}>
                Our <span className="lc-accent" style={{ textTransform: "none" }}>Services</span>
              </h2>
            </div>
            <p>Every format a modern brand needs — planned, shot and finished by one team, so the story stays consistent from idea to final cut.</p>
          </div>
          <ul className="lc-svc-list">
            {SERVICES.map((s, i) => (
              <li key={s.title} className="lc-svc" data-rv data-hover-video>
                <span className="lc-svc-num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="lc-svc-title" style={{ margin: 0, fontWeight: 400 }}>
                  <Link href={`/services/${s.slug}`} style={{ color: "inherit", textDecoration: "none" }}>{s.title}</Link>
                </h3>
                <p className="lc-svc-desc" style={{ margin: 0 }}>{s.desc}</p>
                <div className="lc-svc-media">
                  <video src={s.video} poster={s.poster} muted loop playsInline preload="none" aria-hidden />
                </div>
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 44 }} data-rv>
            <Link href="/services" className="lc-btn lc-btn-ghost">All services <Arrow /></Link>
          </div>
        </section>

        {/* ═══ SHOOT LOCATIONS ═══ */}
        <section className="lc-section" style={{ paddingLeft: 0, paddingRight: 0 }} data-nav-theme="cream">
          <div className="lc-spots-head" data-rv>
            <div>
              <span className="lc-eyebrow">Shoot locations</span>
              <h2 className="lc-display lc-h2" style={{ marginTop: 18 }}>
                Frames of <span className="lc-accent" style={{ textTransform: "none" }}>{loc.name}</span>
              </h2>
            </div>
            <p>Places we love to put in front of the camera — we handle recce, timing and permissions so the location works as hard as the script.</p>
          </div>
          <div className="lc-spots" data-lenis-prevent>
            {loc.spots.map((sp, i) => (
              <article className="lc-spot" key={sp.name}>
                <div className="lc-spot-top">
                  <span className="lc-spot-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="lc-spot-tag">{sp.tag}</span>
                </div>
                <div>
                  <h3>{sp.name}</h3>
                  <p>{sp.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ═══ INDUSTRIES + PROCESS ═══ */}
        <section className="lc-section lc-dark" data-nav-theme="dark">
          <div className="lc-split">
            <div className="lc-sticky" data-rv>
              <span className="lc-eyebrow">Who we work with</span>
              <h2 className="lc-display lc-h2" style={{ marginTop: 18 }}>
                Built for <span className="lc-accent" style={{ textTransform: "none" }}>{loc.name}</span> brands
              </h2>
              <ul className="lc-chips">
                {loc.industries.map((ind) => <li key={ind}>{ind}</li>)}
              </ul>
            </div>
            <ol className="lc-steps">
              {PROCESS.map((p) => (
                <li className="lc-step" key={p.t} data-rv>
                  <div>
                    <h3>{p.t}</h3>
                    <p>{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ═══ SHOWREEL BAND ═══ */}
        <section className="lc-reel" data-nav-theme="dark">
          <video src="/videos/projects/project-1.mp4" poster="/videos/posters/project-1.webp" data-autoplay muted loop playsInline preload="none" aria-hidden />
          <div className="lc-reel-inner" data-rv>
            <span className="lc-eyebrow">Showreel</span>
            <span className="lc-display" style={{ marginTop: 18 }}>
              See the <span className="lc-accent" style={{ textTransform: "none" }}>work</span>
            </span>
            <Link href="/studio" className="lc-btn lc-btn-red">Explore the studio <Arrow /></Link>
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section className="lc-section" data-nav-theme="cream">
          <div className="lc-faq">
            <div data-rv>
              <span className="lc-eyebrow">FAQ</span>
              <h2 className="lc-display lc-h2" style={{ marginTop: 18 }}>
                Questions from <span className="lc-accent" style={{ textTransform: "none" }}>{loc.name}</span>
              </h2>
              <div className="lc-faq-contact">
                <a href={PHONE_HREF}>{PHONE}</a>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>
            <div className="lc-faq-list" data-rv>
              {loc.faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}<span className="lc-faq-icon" aria-hidden /></summary>
                  <p className="lc-faq-a">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ OTHER CITIES ═══ */}
        <section className="lc-section lc-dark" data-nav-theme="dark">
          <span className="lc-eyebrow" data-rv>We also shoot in</span>
          <ul className="lc-cities">
            {others.map((o) => (
              <li key={o.slug} data-rv>
                <Link href={`/locations/${o.slug}`}>
                  <span className="lc-display">{o.name}</span>
                  <span className="lc-cities-ml" lang="ml">{o.malayalam}</span>
                  <span className="lc-cities-arrow"><Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <BreakTheMold />
      <Footer />
    </div>
  );
}
