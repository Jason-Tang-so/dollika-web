import type { Metadata } from "next";
import Link from "next/link";
import { litters, kittenStatuses } from "@/data/kittens";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Kittens & Waitlist",
  description:
    "Explore current and planned Dollika Ragdoll kittens, understand our adoption process, and join the quiet waitlist.",
};

const statusTone: Record<string, "neutral" | "success" | "warning"> = {
  Available: "success",
  Reserved: "warning",
  Planned: "neutral",
  Staying: "neutral",
};

export default function KittensPage() {
  return (
    <div className="container-page space-y-10 pt-6 md:space-y-12 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Kittens &amp; waitlist
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          Quiet, intentional placements.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          We raise a very small number of kittens each year. Our focus is on
          calm, people-oriented homes, thoughtful matching and a transparent,
          unhurried process.
        </p>
      </div>

      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-1.5">
            <h2 className="font-serif text-xl text-zinc-900">
              Sample litters
            </h2>
            <p className="text-sm text-zinc-600">
              The litters below are examples to illustrate structure, not live
              availability. We will always confirm details privately.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs text-zinc-600">
            {kittenStatuses.map((status) => (
              <div
                key={status}
                className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    status === "Available"
                      ? "bg-emerald-500"
                      : status === "Reserved"
                      ? "bg-amber-500"
                      : "bg-zinc-400"
                  }`}
                />
                <span>{status}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {litters.map((litter) => (
            <div key={litter.code} className="card-soft bg-white p-5 md:p-6">
              <div className="flex flex-col justify-between gap-3 md:flex-row md:items-baseline">
                <div className="space-y-1">
                  <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
                    {litter.code}
                  </p>
                  <h3 className="font-serif text-lg text-zinc-900">
                    {litter.title}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {litter.born} · {litter.theme}
                  </p>
                </div>
                <p className="max-w-md text-xs text-zinc-600">
                  {litter.statusNote}
                </p>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {litter.kittens.map((kitten) => (
                  <div
                    key={kitten.id}
                    className="rounded-2xl border border-zinc-200 bg-zinc-50 p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-sm text-zinc-900">
                        {kitten.name}
                      </p>
                      <Badge tone={statusTone[kitten.status] ?? "neutral"}>
                        {kitten.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-zinc-600">
                      {kitten.colour}
                    </p>
                    <p className="mt-2 text-[11px] text-zinc-500">
                      {kitten.fromParents}
                    </p>
                    {kitten.estimatedGoHome ? (
                      <p className="mt-1 text-[11px] text-zinc-500">
                        Estimated go-home: {kitten.estimatedGoHome}
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
          <h2 className="font-serif text-xl text-zinc-900">
            A calm, three-step adoption process.
          </h2>
          <ol className="space-y-3 text-sm text-zinc-700">
            <li className="flex gap-3">
              <span className="mt-[3px] h-6 w-6 rounded-full border border-zinc-300 text-center text-xs leading-6 text-zinc-600">
                1
              </span>
              <span>
                <strong className="font-medium text-zinc-900">
                  Quiet introduction.
                </strong>{" "}
                You share a little about your home, routines and preferences
                using our waitlist form.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-[3px] h-6 w-6 rounded-full border border-zinc-300 text-center text-xs leading-6 text-zinc-600">
                2
              </span>
              <span>
                <strong className="font-medium text-zinc-900">
                  Thoughtful matching.
                </strong>{" "}
                When a suitable litter is planned or born, we reach out
                individually — no mass emails, no pressure.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-[3px] h-6 w-6 rounded-full border border-zinc-300 text-center text-xs leading-6 text-zinc-600">
                3
              </span>
              <span>
                <strong className="font-medium text-zinc-900">
                  Calm preparation.
                </strong>{" "}
                You receive a tailored, written guide for your home, and we stay
                in touch before and after your kitten comes home.
              </span>
            </li>
          </ol>
        </div>

        <div className="card-soft flex flex-col justify-between gap-4 bg-white p-5 md:p-6">
          <div className="space-y-2">
            <h2 className="font-serif text-lg text-zinc-900">
              Join the quiet waitlist.
            </h2>
            <p className="text-sm text-zinc-600">
              There is no obligation and no mailing list. We simply keep your
              details on file and reach out when there may be a good fit.
            </p>
            <p className="text-xs text-zinc-500">
              You can ask to be removed from the waitlist at any time with a
              single email — no questions asked.
            </p>
          </div>
          <Link href="/contact">
            <Button variant="primary">Open waitlist form</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

