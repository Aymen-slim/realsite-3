import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saturn Estate — Waterfront Residences & Private Estates",
  description:
    "A considered collection of waterfront villas, sky residences, and private estates. Saturn Estate pairs architectural rigor with discreet advisory.",
  openGraph: {
    title: "Saturn Estate — Waterfront Residences & Private Estates",
    description:
      "A considered collection of waterfront villas, sky residences, and private estates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="antialiased min-h-screen bg-white text-[#1c2328] font-sans">
        {children}
      </body>
    </html>
  );
}
