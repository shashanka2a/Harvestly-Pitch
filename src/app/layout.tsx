import type { Metadata } from "next";
import { Lora, Manrope } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "./providers";
import "../styles/globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Harvestly - India's Farmer Marketplace",
  description: "Fresh. Fair. From the Source. Connecting verified farmers directly with consumers, restaurants, and retailers.",
  keywords: ["farmers", "marketplace", "agriculture", "fresh produce", "India"],
  authors: [{ name: "Harvestly" }],
  openGraph: {
    title: "Harvestly - India's Farmer Marketplace",
    description: "Fresh. Fair. From the Source.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${lora.variable} ${manrope.variable}`} style={{ fontFamily: 'var(--font-manrope), sans-serif' }}>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}

