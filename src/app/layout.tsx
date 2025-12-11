import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "../styles/globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk"
});

const SITE_URL = "https://chaymafarhat.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Chayma Farhat | Creative Developer",
    template: "%s | Chayma Farhat"
  },
  description: "Full Stack Developer crafting exceptional digital experiences with modern web technologies",
  keywords: [
    "Full Stack Developer",
    "Creative Developer",
    "Web Development",
    "React",
    "Next.js",
    "Frontend Developer",
    "Portfolio"
  ],
  authors: [{ name: "Chayma Farhat" }],
  creator: "Chayma Farhat",
  publisher: "Chayma Farhat",
  openGraph: {
    title: "Chayma Farhat | Creative Developer",
    description: "Full Stack Developer crafting exceptional digital experiences with modern web technologies",
    url: SITE_URL,
    siteName: "Chayma Farhat",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Chayma Farhat - Creative Developer"
      }
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${spaceGrotesk.className} antialiased`}>
        <div className="flex min-h-screen flex-col bg-background text-foreground">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </div>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}