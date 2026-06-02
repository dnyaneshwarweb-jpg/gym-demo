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

export const metadata = {
  title: "EliteForge Fitness | Premium Gym & Fitness Center",
  description:
    "EliteForge Fitness offers world-class training programs, certified coaches, modern equipment, and transformation-focused fitness solutions for men and women.",

  keywords: [
    "Gym",
    "Fitness Center",
    "Personal Training",
    "Weight Loss",
    "Strength Training",
    "Women's Fitness",
    "EliteForge Fitness",
  ],

  authors: [{ name: "DnyanuX" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
