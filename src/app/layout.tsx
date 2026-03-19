import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1e293b",
};

export const metadata: Metadata = {
  title: {
    default: "S NEW ROOF - Professional Roofing Services in Orange County & LA",
    template: "%s | S NEW ROOF"
  },
  description: "Professional roofing installation, replacement, and repair services serving Orange County and Los Angeles County homeowners. Licensed & Insured (C39 Lic. #1122623). Free Inspections Available! Call (714) 770-4756",
  keywords: ["roofing", "roof repair", "roof replacement", "Orange County", "LA County", "Los Angeles County", "Santa Ana", "Anaheim", "Irvine", "S NEW ROOF", "roofing contractor", "home improvement", "roof installation", "free roof inspection"],
  authors: [{ name: "S NEW ROOF" }],
  creator: "S NEW ROOF Inc.",
  publisher: "S NEW ROOF Inc.",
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
    icon: "https://i.ibb.co.com/JjSZ3fF8/Untitled-design-2.png",
    apple: "https://i.ibb.co.com/JjSZ3fF8/Untitled-design-2.png",
  },
  openGraph: {
    title: "S NEW ROOF - Professional Roofing Services",
    description: "Your trusted roofing partner in Orange County & LA County. Licensed & Insured. Free inspections available!",
    url: "https://snewroof.com",
    siteName: "S NEW ROOF",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://i.ibb.co.com/JjSZ3fF8/Untitled-design-2.png",
        width: 1200,
        height: 630,
        alt: "S NEW ROOF - Professional Roofing Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "S NEW ROOF - Professional Roofing Services",
    description: "Your trusted roofing partner in Orange County & LA County. Free inspections available!",
    images: ["https://i.ibb.co.com/JjSZ3fF8/Untitled-design-2.png"],
  },
  alternates: {
    canonical: "https://snewroof.com",
    languages: {
      "en-US": "https://snewroof.com",
      "es-US": "https://snewroof.com/?lang=es",
    },
  },
  category: "home improvement",
  classification: "Roofing Contractor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://i.ibb.co.com" />
        <link rel="dns-prefetch" href="https://i.ibb.co.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
