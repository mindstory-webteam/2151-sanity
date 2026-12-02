import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import SmoothScroll from "@/component/SmoothScroll";
import VideoManager from "@/component/VideoManager";
import WhatsAppFloat from "@/component/WhatsAppFloat";
import FestiveLayer from "@/component/christmas/FestiveLayer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://21fiftyone.com"),
  title: "Video Production Company in Kozhikode, Kerala | 21Fiftyone",
  description: "Looking for a video production company in Kozhikode? 21Fiftyone creates cinematic brand videos, commercials, reels, and digital content in Kerala. Contact Us Now!",
   alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/logo/2151icon.png",
  },
  
   verification: {
    google: "1-WhDAqdhHAFquzeH_Ng5GewcF94oqd_t6NwEblLpSk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* All brand fonts load here in ONE request (components no longer @import
            their own copies, which blocked rendering many times per page).
            Fonts used by Hero2, StatsSection, and the blog pages
            (Anton / Playfair Display / DM Sans). These were never
            actually loaded anywhere — this is why that text was
            rendering in a fallback system font. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600&family=Montserrat:wght@400;500;600;700;800&family=Barlow:wght@300;400;500;600;700&family=Barlow+Condensed:ital,wght@0,700;0,900;1,700;1,900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager — moved here from <head>. Next.js
            auto-hoists `beforeInteractive` scripts to the document
            head at build/runtime regardless of where they're written
            in the tree, so keeping it manually inside <head> created
            a duplicate-handling conflict that triggered a dev-only
            "Encountered a script tag while rendering React component"
            warning. Placement here still lands it before hydration,
            just without the warning.
            Now afterInteractive so GTM never blocks first paint. */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KNLJ97HK');`,
          }}
        />
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KNLJ97HK"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <SmoothScroll />
        <VideoManager />
        {children}
        <WhatsAppFloat />
        {/* Christmas: on by itself 25 Nov – 6 Jan, see CHRISTMAS.md */}
        <FestiveLayer />
      </body>
    </html>
  );
}