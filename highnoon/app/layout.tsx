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
  title: "High Noon",
  description: "Rock Band",
};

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
