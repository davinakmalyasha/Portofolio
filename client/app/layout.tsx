import React from "react";
import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_NAME, SITE_URL } from "../constants/site";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

// Detail surfaces (case-study modals, detail cards, credentials) and all
// body/label text use one readable sans family. Syne remains for display
// headings only, preserving the 3D concept's identity.
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Davin | Portfolio",
  description: "Futuristic Monochrome 3D Helix Portfolio Landing Page",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Davin | Portfolio",
    description: "Futuristic Monochrome 3D Helix Portfolio Landing Page",
    type: "website",
    url: "/",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: "Davin | Portfolio",
    description: "Futuristic Monochrome 3D Helix Portfolio Landing Page",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): React.JSX.Element {
  return (
    <html lang="en" className={`${syne.variable} ${plusJakarta.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
