import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nadinho | Full Stack Web3 Developer & Instructor",
  description: "Personal portfolio of Nadinho, a Full Stack Web3 Developer and Instructor based in Nigeria and available remotely. Specializing in minimalist, production-ready dApps.",
  keywords: ["Web3 Developer", "Full Stack Developer", "Blockchain Instructor", "Nigeria Developer", "Remote", "Next.js", "Solidity", "Starknet"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="bg-background text-foreground antialiased selection:bg-cyan/30 selection:text-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
