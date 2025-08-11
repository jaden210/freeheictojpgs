import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import React from "react";
import { getSiteUrl } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "HEIC to JPG – Free Online HEIC to JPEG Converter (Unlimited)",
    template: "%s | HEIC to JPG"
  },
  description:
    "Convert HEIC to JPG instantly in your browser. Free, fast, unlimited uploads, no email or watermark. Drag and drop .HEIC images and download high‑quality JPEGs.",
  keywords: [
    "heic to jpg",
    "heic to jpeg",
    "convert heic",
    "heic converter",
    "iphone photos to jpg",
    "free heic converter",
    "online heic to jpg"
  ],
  authors: [{ name: "HEIC to JPG" }],
  creator: "HEIC to JPG",
  publisher: "HEIC to JPG",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "HEIC to JPG – Free Online HEIC to JPEG Converter (Unlimited)",
    description:
      "Convert HEIC to JPG in the browser. Free and unlimited. Drag & drop, instant downloads, and zip multiple files.",
    url: "/",
    siteName: "HEIC to JPG",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "HEIC to JPG – Free Online HEIC to JPEG Converter",
    description:
      "Convert HEIC to JPG instantly. Free, unlimited, no signup.",
    creator: "@heictojpg"
  },
  category: "utilities"
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover" as const,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
