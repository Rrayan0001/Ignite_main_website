import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import WelcomeAnimationWrapper from "@/components/WelcomeAnimationWrapper";
import LenisProvider from "@/components/LenisProvider";
import AosProvider from "@/components/AosProvider";
import ScrollManager from "@/components/ScrollManager";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import "aos/dist/aos.css";
import "./globals.css";

// Self-hosted via next/font — exposed as CSS variables consumed by globals.css
const displayFont = localFont({
  src: "./fonts/big-shoulders-display-latin.woff2",
  weight: "700 900",
  style: "normal",
  variable: "--font-big-shoulders",
  display: "swap",
  fallback: ["sans-serif"],
});

const bodyFont = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "300 800",
  style: "normal",
  variable: "--font-inter",
  display: "swap",
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://theignitefitness.com'),
  title: "IGNITE FITNESS — Premier Fitness Club & Gym | Dharwad",
  description:
    "Ignite Fitness is Dharwad's premier high-performance gym on PB Road. Elite personal trainers, heavy iron strength zones, CrossFit functional arena, and biomechanics-based transformation programs.",
  keywords: "gym Dharwad, Ignite Fitness Dharwad, Ignite Prime, personal trainer Dharwad, fitness club Dharwad, PB Road gym",
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.png',
  },
  openGraph: {
    title: "IGNITE FITNESS — Premier Fitness Club Dharwad",
    description: "Ignite Your Potential. Experience Dharwad's top-rated fitness gym.",
    url: "https://theignitefitness.com",
    siteName: "IGNITE FITNESS",
    locale: "en_IN",
    type: "website",
    images: [{ url: '/bg_remove_logo.png', width: 512, height: 512, alt: 'IGNITE FITNESS Logo' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body suppressHydrationWarning>
        <WelcomeAnimationWrapper />
        <LenisProvider>
          <Navbar />
          <ScrollManager />
          <AosProvider>{children}</AosProvider>
          <Footer />
          <ChatWidget />
        </LenisProvider>
      </body>
    </html>
  );
}
