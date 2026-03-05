import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about the Dollika cattery philosophy: low-volume, health-first Ragdolls raised slowly and quietly in the UK.",
};

export default function AboutPage() {
  return (
    <div className="container-page space-y-8 pt-6 md:space-y-10 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          About Dollika
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          A small, thoughtful cattery.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          Dollika was created for people who appreciate quiet, intentional
          breeding. We work with a very limited number of cats and carefully
          planned litters, prioritising health, temperament and a calm,
          transparent relationship with each family we place kittens with.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
          <h2 className="font-serif text-xl text-zinc-900">
            Our breeding philosophy
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            We believe that good breeding is quiet, methodical and transparent.
            Health testing, thoughtful pairing and slow, considered socialisation
            are non‑negotiable. We share veterinary reports, genetic testing and
            honest context for each cat we work with.
          </p>
          <p className="text-sm leading-relaxed text-zinc-600">
            Litters are planned around the wellbeing of our queens, not
            waiting lists. This means you may sometimes wait longer, but
            never at the expense of the cats in our care.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 md:p-6">
          <h2 className="font-serif text-xl text-zinc-900">
            Home environment
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            Our cats live in our home, not in commercial-style facilities.
            Kittens grow up around everyday household sounds, gentle visitors
            and calm, predictable routines. We focus on building confidence
            without overwhelming them.
          </p>
          <p className="text-sm leading-relaxed text-zinc-600">
            We send kittens home with a familiar scent, detailed written care
            notes and a clear handover so that both you and your kitten feel
            prepared rather than rushed.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
        <h2 className="mb-3 font-serif text-xl text-zinc-900">
          A note on ethics
        </h2>
        <p className="text-sm leading-relaxed text-zinc-600">
          We are not a rescue and do not position ourselves as such. We work
          within the ethical framework of responsible, small‑scale breeding and
          are transparent about what that means. If we are not the right fit,
          we are always happy to gently signpost you towards alternative, more
          suitable options.
        </p>
      </div>
    </div>
  );
}

