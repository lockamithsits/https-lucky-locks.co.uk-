import type { Metadata, Viewport } from "next";
import { SITE } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import "./globals.css";
import "./article.css";

// GSC verification (meta + googleb7d79ba7b0fa42b4.html, Peckham property
// file) and GTM container GTM-M5D3HD7X for www.locksmithpeckham.co.uk,
// owner-supplied 2026-12-02 (pasted tag, install manually). Site moved here
// from lucky-locks.co.uk 2026-12-02; the old values (GSC
// k-FtyncRN_VwdCH8duXek_qIbDl-gwnFfnoO3e-I_68, GTM-5K8MTG5X,
// GTM-K5K2DLQS) are retired and must NOT be reintroduced.

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: "Locksmith Peckham, Southwark | Lucky Locks | 07984 547185",
  description:
    "Locksmith in Peckham, Southwark, London SE15 — Lucky Locks is a 24-hour emergency locksmith in Peckham. Call us on 07984 547185 today.",
  verification: {
    google: "QfUn6DjJ_V8JZUYGAPDHyTPyVvzmvs5zxBdFtVjAJqY",
  },
  openGraph: {
    siteName: SITE.name,
    type: "website",
    locale: "en_GB",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Lucky Locks — Locksmith in Peckham, Southwark, London SE15. Call 07984 547185." }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0b2138",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-M5D3HD7X"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />
      </head>
      <body>
        <Header />
        <main id="main-content" className="mx-auto max-w-6xl px-4 pb-28 pt-6 sm:px-6 md:pb-12">
          {children}
        </main>
        <Footer />
        <MobileCtaBar />
      </body>
    </html>
  );
}
