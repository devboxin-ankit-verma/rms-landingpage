import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Roboto, Lobster } from "next/font/google";
import "./globals.css";
import { NoiseOverlay } from "@/components/shared/noise-overlay";

const roboto = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["100", "300", "400", "500", "700", "900"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const lobster = Lobster({
  subsets: ["latin"],
  variable: "--font-lobster",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RestoPOS — AI-Powered Restaurant POS & Management Platform",
  description:
    "The all-in-one restaurant management platform. Smart billing, kitchen display, inventory, analytics, QR ordering & more. Trusted by 5,000+ restaurants.",
  keywords: [
    "restaurant POS",
    "restaurant management",
    "kitchen display system",
    "QR ordering",
    "restaurant analytics",
    "India POS",
  ],
  openGraph: {
    title: "RestoPOS — Run Your Restaurant Smarter",
    description:
      "AI-powered POS & restaurant management platform for modern restaurants.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${plusJakarta.variable} ${lobster.variable}`}
    >
      <body className="font-sans antialiased">
        <NoiseOverlay />
        {children}
      </body>
    </html>
  );
}
