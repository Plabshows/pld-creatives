import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Performance Lab Dubai | Premium Entertainment & Production",
  description: "Ibiza-born, Dubai-based agency defining premium entertainment. Visual characters, immersive events, and brand activations.",
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${orbitron.variable} antialiased selection:bg-accent selection:text-dark`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
