import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important information about the limits of advice and information provided by Dollika.",
};

export default function DisclaimerPage() {
  return (
    <div className="container-page space-y-6 pt-6 md:space-y-8 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Disclaimer
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          Gentle, but not clinical advice.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          Everything we share on this website is based on our own experience as
          small‑scale breeders. It is not a replacement for professional
          veterinary or legal advice.
        </p>
      </div>

      <div className="space-y-2 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
        <h2 className="font-serif text-xl text-zinc-900">
          Not medical or legal advice
        </h2>
        <p className="text-sm text-zinc-600">
          Information on this site, including any guides or tools (such as the
          care checklist or name suggestions), is provided for general
          information only. It should not be treated as medical, behavioural or
          legal advice.
        </p>
      </div>

      <div className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 md:p-6">
        <h2 className="font-serif text-xl text-zinc-900">Always speak to a vet</h2>
        <p className="text-sm text-zinc-600">
          You should always consult a qualified veterinary professional who knows
          your cat&apos;s individual history before making decisions about their
          health, diet or welfare. Where our suggestions differ from their
          guidance, follow the professional advice.
        </p>
      </div>
    </div>
  );
}

