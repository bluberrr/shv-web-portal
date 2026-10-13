// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { MainShell } from "../components/layout/MainShell";
import { SITE } from "../lib/seo";
import { ogPath } from "../lib/og";
import "./globals.css";
import "./theme.css"; // dark theme layer, switched on by data-theme below

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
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
      className={inter.variable}
    >
      <body className="min-h-screen flex flex-col bg-white font-sans text-neutral-900 antialiased">
        <Header />
        <MainShell>{children}</MainShell>
        <Footer />
      </body>
    </html>
  );
}
