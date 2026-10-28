// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { MainShell } from "../components/layout/MainShell";
import { SITE } from "../lib/seo";
import { ogPath } from "../lib/og";
import "./fonts.css"; // SHV Sans
import "./globals.css";
import "./theme.css"; // dark theme layer, switched on by data-theme below

// Defaults for every page. Pages set their own title, description, canonical
// URL and share image with pageMeta() from lib/seo.ts; anything a page
// leaves out falls back to these.
export const metadata: Metadata = {
  // Makes every relative URL below (share images, canonical links) absolute.
  // One host for everything: www. Point the bare domain at it with a 308 in
  // your host's domain settings.
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  title: { default: SITE.title, template: "%s · SHV Groups" },
  description: SITE.description,
  // from the brand kit: the small mark at 16 to 64 px, the app icon for phones
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/shv-mark-small-ink.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    title: SITE.title,
    description: SITE.description,
    images: [{ url: ogPath("home"), width: 1200, height: 630, alt: SITE.title, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    site: SITE.twitter,
    title: SITE.title,
    description: SITE.description,
    images: [ogPath("home")],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      // "dark" = black site. Delete this one line to go back to the white site.
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        {/* the two weights every page uses, fetched before the CSS asks */}
        <link rel="preload" href="/fonts/SHVSans-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/SHVSans-Medium.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col bg-white font-sans text-neutral-900 antialiased">
        <Header />
        <MainShell>{children}</MainShell>
        <Footer />
      </body>
    </html>
  );
}
