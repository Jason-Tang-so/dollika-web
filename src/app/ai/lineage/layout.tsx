import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lineage Story Generator",
  description:
    "Pairing rationale and expected focus areas from parent highlights and breeding goals. For storytelling.",
};

export default function LineageToolLayout({
  children,
}: { children: React.ReactNode }) {
  return children;
}
