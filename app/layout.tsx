import type { Metadata } from "next";
import WelcomeAnimationWrapper from "@/components/WelcomeAnimationWrapper";
import LenisProvider from "@/components/LenisProvider";
import AosProvider from "@/components/AosProvider";
import ScrollManager from "@/components/ScrollManager";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import "aos/dist/aos.css";
import "./globals.css";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
      </head>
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

