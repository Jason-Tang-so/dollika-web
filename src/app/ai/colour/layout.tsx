import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Colour Outcome Simulator",
  description:
    "Explore possible colour and pattern outcomes from parent combinations. Illustrative only — not genetic advice.",
};

export default function ColourToolLayout({
  children,
}: { children: React.ReactNode }) {
  return children;
}
