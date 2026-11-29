import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ThemeScript } from "@/components/layout/ThemeScript";
import { bodyFont, displayFont } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: "3S Sushi Leipzig",
  description: "Sushi & vietnamesische Küche in Leipzig-Neulindenau.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="de"
      className={`${displayFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="theme-color" content="#0a0f0c" />
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
