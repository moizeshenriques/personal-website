import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import AppShell from "@/components/AppShell";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.moizeshenriques.com"),
  title: {
    default: "Moizés Almeida",
    template: "%s — Moizés Almeida",
  },
  description:
    "Moizés Almeida — CS graduate at Tufts. Systems programmer, teaching fellow, and interdisciplinary engineer interested in protocols, compilers, virtual machines, and the interface between people and software.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    title: "Moizés Almeida",
    description:
      "CS graduate at Tufts. Systems programmer, teaching fellow, and interdisciplinary engineer.",
    images: ["/assets/portrait.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moizés Almeida",
    description:
      "CS graduate at Tufts. Systems programmer, teaching fellow, and interdisciplinary engineer.",
    images: ["/assets/portrait.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c1a2e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
