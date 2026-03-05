import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Temperament Blend Insight",
  description:
    "Likely tendencies and watch-outs when blending two parents’ temperament tags. Illustrative only.",
};

export default function TemperamentToolLayout({
  children,
}: { children: React.ReactNode }) {
  return children;
}
