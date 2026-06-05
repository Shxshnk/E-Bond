import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "E-Bonding | Enterprise Support Portal",
  description: "Enterprise ticketing integration and support workflow platform. Synchronize operations with external platforms in real-time.",
  keywords: "E-Bonding, Ticketing, Support, Integration, Workflow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-[#030712] text-slate-100 selection:bg-primary/30 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
