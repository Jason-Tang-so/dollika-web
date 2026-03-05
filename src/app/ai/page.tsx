import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Dollika Lab",
  description:
    "Dollika Lab: Transparent, responsible, data-informed insights (illustrative). Colour, temperament, compatibility, and lineage tools.",
};

const TOOLS = [
  {
    href: "/ai/colour",
    title: "Colour Outcome Simulator",
    description:
      "Explore possible colour and pattern outcomes from parent combinations. Illustrative likelihoods only.",
  },
  {
    href: "/ai/temperament",
    title: "Temperament Blend Insight",
    description:
      "See likely tendencies and watch-outs when blending two parents’ temperament tags. Not predictive.",
  },
  {
    href: "/ai/match",
    title: "Compatibility Matcher",
    description:
      "Rough match indication between your household and preferred kitten temperament. Conversation starter only.",
  },
  {
    href: "/ai/lineage",
    title: "Lineage Story Generator",
    description:
      "Pairing rationale and expected focus areas from parent highlights and breeding goals. For storytelling.",
  },
] as const;

const DISCLAIMER =
  "Illustrative guidance only. Not veterinary, medical, or genetic advice.";

export default function AiPage() {
  return (
    <div className="container-page space-y-8 pt-6 md:space-y-10 md:pt-8">
      <header className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Dollika Lab
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          Transparent, responsible, data-informed insights (illustrative).
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          Use these tools to explore possible outcomes, temperament tendencies,
          and placement fit. They are for guidance and conversation only — not
          veterinary, medical, or genetic advice.
        </p>
        <p className="text-xs text-zinc-500" role="note">
          {DISCLAIMER}
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {TOOLS.map((tool) => (
          <article
            key={tool.href}
            className="card-soft flex flex-col gap-4 bg-white p-5 md:p-6"
          >
            <div className="space-y-2">
              <h2 className="font-serif text-xl text-zinc-900">{tool.title}</h2>
              <p className="text-sm text-zinc-600">{tool.description}</p>
            </div>
            <div className="mt-auto flex flex-wrap items-center gap-3">
              <Link href={tool.href}>
                <Button variant="primary" size="sm">
                  Open tool
                </Button>
              </Link>
              <p className="text-[11px] text-zinc-500">
                Illustrative, not veterinary advice.
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
