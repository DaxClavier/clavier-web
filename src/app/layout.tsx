import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import ClientEnhancements from "@/components/layout/ClientEnhancements";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "eleveight — Creative Studio",
  description: "Dark-themed creative studio website clone built with Next.js 14, Tailwind CSS, and Framer Motion.",
  icons: {
    icon: "/logo/24x24.png",
    shortcut: "/logo/24x24.png",
    apple: "/logo/24x24.png",
  },
  openGraph: {
    title: "eleveight — Creative Studio",
    description: "We craft digital experiences that elevate brands.",
    images: [{ url: "https://picsum.photos/1200/630?random=8" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body">
        <ClientEnhancements />
        {children}
      </body>
    </html>
  );
}
