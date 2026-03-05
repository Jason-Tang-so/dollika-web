import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compatibility Matcher",
  description:
    "Rough match indication between your household and preferred kitten temperament. Conversation starter only.",
};

export default function MatchToolLayout({
  children,
}: { children: React.ReactNode }) {
  return children;
}
