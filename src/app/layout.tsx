import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/json-ld";
import { businessDetails } from "@/config/business";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${businessDetails.name} | Professional Auto Repair in Missoula, MT`,
    template: `%s | ${businessDetails.name}`
  },
  description: `Top-rated auto repair and commercial fleet services in Missoula. Visit ${businessDetails.name} at ${businessDetails.address} for precision diagnostics and mechanical excellence.`,
  keywords: ["auto repair Missoula", "fleet maintenance MT", "commercial auto repair", "mechanic Missoula", "accurate auto repair"],
  alternates: {
    canonical: "https://accurateautorepairmissoula.com"
  },
  openGraph: {
    title: `${businessDetails.name} | Missoula Auto Repair`,
    description: "Missoula's premier destination for high-performance auto repair and commercial fleet management.",
    url: "https://accurateautorepairmissoula.com",
    siteName: businessDetails.name,
    locale: "en_US",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-bg-light text-foreground`}
      >
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
