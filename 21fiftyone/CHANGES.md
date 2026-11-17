# 21Fiftyone (Sanity version) — Optimisation & Location Pages

Everything else in this project (blog, Sanity, services pages, forms, thank-you page, content and design)
is unchanged. Only the items below were added or edited.

## Run it
```bash
npm install
npm run dev
npm run build && npm start
```
> Windows tip: keep the project in a short folder path (e.g. `C:\sites\21fiftyone`).

## New location pages
| URL | Short URL (301 redirect) |
|---|---|
| `/locations` | hub page with all 5 cities |
| `/locations/palakkad` | `/palakkad` |
| `/locations/thrissur` | `/thrissur` |
| `/locations/calicut` | `/calicut`, `/kozhikode` |
| `/locations/ernakulam` | `/ernakulam`, `/kochi` |
| `/locations/trivandrum` | `/trivandrum`, `/thiruvananthapuram` |

- All city copy (landmarks, industries, FAQs) is in **`lib/locations.ts`**.
- Each service row links to your existing `/services/[slug]` pages.
- Each city has its own title, description, canonical URL, and LocalBusiness + FAQ + Breadcrumb JSON-LD.
- "Locations" was added to the navbar menu and as a footer column.
- New `app/sitemap.ts` (pages, services, locations and Sanity blog posts) and `app/robots.ts`.

New files: `app/locations/*`, `component/location/LocationFx.tsx`, `lib/locations.ts`,
`component/SmoothScroll.tsx`, `component/VideoManager.tsx`, `app/sitemap.ts`, `app/robots.ts`.

## Performance
- Media went from about 500 MB to about 19 MB:
  - videos re-encoded to H.264 MP4 with posters (`public/videos/posters/`)
  - project previews are now 25-second loops
  - images resized to 1920px
  - favicon resized to 512px
  - unused videos removed
- Renamed videos (references updated in components, `app/enquiry`, `lib/data/services.ts`):
  - `banner/7011667_Film_Filming…webm` → `hero-1.mp4`
  - `banner/0_Ladybug…webm` → `hero-2.mp4`
  - `banner/7011716_Filming_Directing…webm` → `hero-3.mp4`
  - `banner/s-1..6.webm` → `banner/s-1..6.mp4`
  - `video-1..3.webm` → `video-1..3.mp4`
  - `projects/video-3.webm` → `projects/project-1.mp4`
  - Neramayi → `project-2.mp4`
  - Ayyappa → `project-3.mp4`
- Fonts: ~30 per-component `@import`s were removed. The font `<link>` in `app/layout.tsx` now loads all brand fonts in one request.
- `VideoManager`: only on-screen videos play, and they pause when the tab is hidden.
- `SmoothScroll`: one Lenis instance synced with GSAP (off on touch devices and with reduced motion).
  The duplicate Lenis in Projectssection and the unused `@studio-freight/lenis` package were removed.
- GTM moved to `afterInteractive`.
- `next.config.ts` gained a 1-year cache header for media, AVIF/WebP images, and the short location redirects.
- The Features videos gained `playsInline` (iPhone autoplay).
- The stray `component/ServicesSection.jsx` entry was removed from `tsconfig.json`.
