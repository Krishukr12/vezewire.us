import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    default: "VezeWire USA — Precision Cable Assembly & Wire Harness Manufacturing for OEMs",
    template: "%s | VezeWire USA",
  },
  description: site.description,
  authors: [{ name: "VezeWire USA" }],
  openGraph: {
    siteName: "VezeWire USA",
    type: "website",
    title: "VezeWire USA — Precision Cable Assembly Manufacturing for OEMs",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#262a30",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen min-w-0 flex-col overflow-x-clip">
        <Header />
        <main className="min-w-0 flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
