import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const headingSerif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const bodySans = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dollika.example.com"),
  title: {
    default: "Dollika — UK Boutique Ragdoll Cattery",
    template: "%s — Dollika Ragdolls",
  },
  description:
    "Dollika is a small, boutique Ragdoll cattery in the UK, focused on health, temperament, and transparent breeding practices.",
  openGraph: {
    title: "Dollika — UK Boutique Ragdoll Cattery",
    description:
      "Thoughtfully bred Ragdoll cats with health, temperament, and transparency at the heart of everything we do.",
    type: "website",
    url: "https://dollika.example.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bodySans.variable} ${headingSerif.variable} bg-zinc-50 text-zinc-900 antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1 pb-16 pt-4 md:pt-6">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

