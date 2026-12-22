import type { Metadata } from "next";
import { Geist, Geist_Mono, Vast_Shadow } from "next/font/google";
import "./globals.css";
import Header from "./header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const vastShadow = Vast_Shadow({
  variable: "--font-vast-shadow",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "High Noon BXL | Modern Blues Rock Band in Brussels",
  description: 'High Noon BXL is a modern blues rock band based in Brussels, Belgium. Listen to the new album "From Dust and Sand" and book live shows.',
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "High Noon BXL — From Dust and Sand (Out Now)",
    description:
      "Modern blues rock from Brussels: energetic live shows, driving riffs, blues-folk-rock and piano bar vibes.",
    url: "/",
    siteName: "High Noon BXL",
    locale: "en_BE",
    type: "website",
  },};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${vastShadow.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        
      </body>
    </html>
  );
}
