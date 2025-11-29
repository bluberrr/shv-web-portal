// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { MainShell } from "../components/layout/MainShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// app/layout.tsx
export const metadata = {
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },

  title: "SHV Groups – Where intelligence meets Presence",
  description:
    "SHV Groups is a multi-division intelligence lab creating AGI, emotional AI, neuroscience-driven systems, and real-world platforms for talent, defense, and new industries.",

   images: [
    {
      url: "/og-image.png", // must start with slash in /public
      width: 1200,
      height: 630,
      alt: "SHV Groups – AGI powering the next era",
    },
  ],
  type: "website",
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
    title: "SHV Groups – Where intelligence meets Presence",
  },
}

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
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
