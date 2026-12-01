"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { WHATSAPP_NUMBER } from "@/component/WhatsAppFloat";

/* =========================================================
   21FIFTYONE — THANK YOU PAGE
   Route: /thank-you
   ...
   ========================================================= */

const STUDIO_EMAIL = "hello@21fiftyone.com";

const NEXT_STEPS = [
  { tc: "00:01", title: "We read your brief", desc: "Your enquiry lands directly with our producers, not a generic inbox." },
  { tc: "00:02", title: "We call you back", desc: "Expect a call or WhatsApp from the studio within 24 working hours." },
  { tc: "00:03", title: "We scope the story", desc: "A short conversation about goals, references and budget — then a proposal." },
];

function ThankYouInner() {
  const params = useSearchParams();

  /* Read the query string ONCE, on first render, and hold it in state.
     The effect below wipes the query off the address bar straight after,
     so anything read lazily later would come back empty — freezing it
     here keeps the greeting, the WhatsApp message and the analytics
     event working from a clean URL. */
  const [lead] = useState(() => ({
    name: (params.get("name") || "").trim(),
    service: (params.get("service") || "").trim(),
    from: params.get("from") === "popup" ? "Enquiry form" : "Hero form",
  }));

  const { name, service, from } = lead;
  const firstName = name.split(/\s+/)[0];

  /* ---------------------------------------------------------
     Clean the URL.

     Zoho's returnURL has to carry ?name=&service=&from= — that is
     the only channel it gives us for passing the submission through
     to this page. Once we've read those values we don't want them
     sitting in the address bar: they're noise if the visitor copies
     the link, and a name in a URL is the kind of thing that ends up
     in referrer headers and analytics reports.

     replaceState rewrites the bar without a navigation or a reload,
     so React state is untouched and there's no extra history entry
     for the back button to land on.
     --------------------------------------------------------- */
  useEffect(() => {
    if (window.location.search) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  /* Conversion tracking — fires with the values captured above */
  useEffect(() => {
    const w = window as unknown as {
      gtag?: (...args: unknown[]) => void;
      fbq?: (...args: unknown[]) => void;
    };
    w.gtag?.("event", "generate_lead", { service, form: from });
    w.fbq?.("track", "Lead", { content_name: service });
  }, [service, from]);

  return (
    <>
      <style>{css}</style>

      <header className="ty-header">
        <a href="/" className="logo">
          <img src="/logo/2151-logo.png" alt="21Fiftyone logo" />
        </a>
        <a href="/" className="btn-ghost">Back to site</a>
      </header>

      <main className="ty">
        <section className="slate">
          <div className="slate-bar" aria-hidden="true">
            <span /><span /><span /><span /><span /><span /><span /><span />
          </div>
          <div className="slate-body">
            <span className="eyebrow">Take 01 · Enquiry received</span>
            <h1>
              {firstName ? (
                <>Thank you, <span>{firstName}.</span></>
              ) : (
                <>Thank <span>you.</span></>
              )}
            </h1>
            <p className="lede">
              Your story is on our desk. A producer from the studio will reach out within
              24 hours to talk it through.
            </p>
            <div className="ty-actions">

               <a className="btn-solid"
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hi 21Fiftyone, I just sent an enquiry${service ? ` about ${service}` : ""}${
                    firstName ? ` (${name})` : ""
                  }.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Skip the wait — WhatsApp us
              </a>
              <a className="btn-ghost" href="/#services">See our work</a>
            </div>
          </div>
        </section>

        <section className="next">
          <div className="section-head">
            <span className="eyebrow">What happens next</span>
            <h2>Three short cuts.</h2>
          </div>
          <ol className="next-list">
            {NEXT_STEPS.map((s) => (
              <li key={s.tc}>
                <span className="tc">{s.tc}</span>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <footer className="ty-footer">
          <span>
            Didn't mean to send this, or need to add something?{" "}
            <a href={`mailto:${STUDIO_EMAIL}`}>{STUDIO_EMAIL}</a>
          </span>
          <div className="socials">
            <a href="https://www.instagram.com/21fiftyone" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.facebook.com/share/1Aw4MkQKzk/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.behance.net/mindstorycreative" target="_blank" rel="noopener noreferrer">Behance</a>
          </div>
        </footer>
      </main>
    </>
  );
}

/* =========================================================
   FRAME-BUSTING GUARD
   ---------------------------------------------------------
   The enquiry form lives in an iframe (public/forms/get-quote.html).
   Zoho's own `returnURL` redirect lands here — but it lands
   *inside that iframe*, because Zoho's server-side redirect
   naturally targets whatever frame submitted the POST.
   Rather than trying to control that from the form side (fragile —
   depends on Zoho's own remote validation script, which we don't
   control), we detect it from here: if this page ever renders
   inside a frame that isn't the top-level window, immediately
   send the *whole tab* to this same URL. Since the iframe is
   same-origin, `window.top` is reachable and this is instant.

   Note this deliberately forwards the FULL href, query string and
   all — the top-level page needs those values to greet the visitor.
   They're stripped from the address bar afterwards, by the effect
   in ThankYouInner.
   ========================================================= */
function useBustOutOfIframe() {
  const [busting, setBusting] = useState(false);

  useEffect(() => {
    try {
      if (window.top && window.top !== window.self) {
        setBusting(true);
        window.top.location.href = window.location.href;
      }
    } catch {
      /* cross-origin top window (shouldn't happen here, same-origin
         iframe) — nothing we can do, just render normally */
    }
  }, []);

  return busting;
}

/* useSearchParams must be wrapped in Suspense in the App Router */
export default function ThankYouPage() {
  const busting = useBustOutOfIframe();

  if (busting) {
    /* avoid painting the full (squished) thank-you page inside the
       iframe for the instant before the top-level redirect fires */
    return null;
  }

  return (
    <Suspense fallback={null}>
      <ThankYouInner />
    </Suspense>
  );
}

/* ============================ CSS ============================ */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,500;1,600&family=Jost:wght@300;400;500;600;700&display=swap');
:root{
  --bg:#ffffff; --bg-alt:#f6f6f6; --line:rgba(0,0,0,0.10);
  --ivory:#121212; --muted:#6e6e6e;
  --gold:#e2231a; --gold-soft:rgba(226,35,26,0.08); --gold-dim:#f3aca6;
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--ivory);font-family:'Jost',sans-serif;font-weight:300;line-height:1.6}
a{color:inherit;text-decoration:none}
img{max-width:100%;display:block}
h1,h2,h4{font-family:'Cormorant Garamond',serif;font-weight:500}
.eyebrow{font-size:11px;letter-spacing:.35em;text-transform:uppercase;color:var(--gold);display:inline-flex;align-items:center;gap:10px}
.eyebrow::before{content:"";width:24px;height:1px;background:var(--gold)}
.btn-ghost{border:1px solid var(--gold-dim);color:var(--gold);padding:11px 22px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;transition:all .3s ease;white-space:nowrap;display:inline-block}
.btn-ghost:hover{background:var(--gold);color:#fff;border-color:var(--gold)}
.btn-solid{background:var(--gold);color:#fff;padding:14px 30px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:500;border:1px solid var(--gold);transition:all .3s ease;display:inline-block}
.btn-solid:hover{background:transparent;color:var(--gold);transform:translateY(-2px)}
a:focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.ty-header{display:flex;align-items:center;justify-content:space-between;padding:22px 40px;border-bottom:1px solid var(--line)}
.logo img{height:38px;width:auto}
.ty{max-width:1240px;margin:0 auto;padding:0 32px}
.slate{margin:80px 0 0;border:1px solid var(--line);background:#fff;box-shadow:0 30px 70px rgba(20,18,14,.08);animation:fadeUp .9s cubic-bezier(.19,1,.22,1) both}
.slate-bar{display:grid;grid-template-columns:repeat(8,1fr);height:14px;overflow:hidden;transform-origin:left center;animation:clap .55s cubic-bezier(.34,1.56,.64,1) .25s both}
.slate-bar span:nth-child(odd){background:var(--ivory)}
.slate-bar span:nth-child(even){background:var(--gold)}
.slate-body{padding:64px 64px 56px}
.slate h1{font-size:clamp(44px,6vw,84px);line-height:.98;font-style:italic;margin:22px 0 20px}
.slate h1 span{color:var(--gold);font-style:normal}
.lede{max-width:520px;color:var(--muted);font-size:16px;margin-bottom:40px}
.ty-actions{display:flex;gap:16px;flex-wrap:wrap;align-items:center}
.next{padding:110px 0 90px}
.section-head h2{font-size:clamp(32px,4vw,50px);font-style:italic;margin-top:14px}
.next-list{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin-top:48px}
.next-list li{background:var(--bg);padding:40px 30px;transition:background .35s ease,transform .35s ease}
.next-list li:hover{background:var(--gold-soft);transform:translateY(-6px)}
.next-list .tc{font-size:12px;color:var(--gold);letter-spacing:.1em;display:block;margin-bottom:26px}
.next-list h4{font-size:24px;font-style:italic;margin-bottom:12px}
.next-list p{color:var(--muted);font-size:14px}
.ty-footer{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding:26px 0 40px;border-top:1px solid var(--line);font-size:12.5px;color:var(--muted)}
.ty-footer a{color:var(--gold)}
.socials{display:flex;gap:18px}
.socials a{color:var(--muted);transition:color .25s ease}
.socials a:hover{color:var(--gold)}
@keyframes fadeUp{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}
@keyframes clap{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(max-width:960px){.next-list{grid-template-columns:1fr}}
@media(max-width:720px){
  .ty-header{padding:18px 20px}.logo img{height:30px}
  .ty{padding:0 20px}.slate{margin-top:40px}.slate-body{padding:40px 24px 36px}
  .ty-actions{flex-direction:column;align-items:stretch}.ty-actions a{text-align:center}
  .next{padding:70px 0 60px}
  .ty-footer{flex-direction:column;align-items:flex-start}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;