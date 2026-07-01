import type { Metadata } from "next";
import { Playfair_Display, Inter, Lora } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ria is our Happiness — Ria's Wedding Blog",
  description:
    "Childhood and Adulthood Memories. Capturing precious moments from childhood to adulthood to wedding.",
  // Search engines ko is site ko index/follow karne se roko (non-searchable)
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} ${lora.variable} bg-white text-fg font-lora leading-[1.7] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
