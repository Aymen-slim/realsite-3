import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saturn Estate - Modern Waterfront Properties & Estates",
  description:
    "Explore luxury waterfront properties available for sale or rental, featuring intuitive navigation and stunning visuals. Streamlined property listings to help you find your dream home.",
  icons: {
    icon: "https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/6526743c8883a6a3ea55e07b_Favicon.jpg",
    apple: "https://cdn.prod.website-files.com/651fc01488b25b66e6353ec9/65267444c0f9ad2654230fd4_Webclip-min.jpg",
  },
  openGraph: {
    title: "Saturn Estate - Modern Waterfront Properties & Estates",
    description:
      "Explore luxury waterfront properties available for sale or rental, featuring intuitive navigation and stunning visuals.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="antialiased min-h-screen bg-white text-[#333333] font-sans">
        {children}
      </body>
    </html>
  );
}
