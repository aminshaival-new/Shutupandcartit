import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ShutUpAndCartIt – Stop Scrolling. Start Carting.",
    template: "%s | ShutUpAndCartIt",
  },
  description:
    "We find internet-worthy products, test them obsessively, and bring you the best deals before everyone else. 2,800+ reviews, 148K subscribers.",
  keywords: ["best products", "deals", "reviews", "affiliate", "tech deals", "shopping"],
  authors: [{ name: "ShutUpAndCartIt Team" }],
  creator: "ShutUpAndCartIt",
  openGraph: {
    type: "website",
    siteName: "ShutUpAndCartIt",
    title: "ShutUpAndCartIt – Stop Scrolling. Start Carting.",
    description: "We find internet-worthy products, test them obsessively, and bring you the best deals before everyone else.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ShutUpAndCartIt – Stop Scrolling. Start Carting.",
    description: "We find internet-worthy products, test them obsessively, and bring you the best deals before everyone else.",
    creator: "@shutupandcartit",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased bg-[#FAFAF8] text-[#0A0A0A]`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
