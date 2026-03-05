import type { Metadata } from "next";
import Link from "next/link";
import { cats, catColours } from "@/data/cats";
import { Badge } from "@/components/ui/Badge";
import { CatImage } from "@/components/ui/CatImage";

export const metadata: Metadata = {
  title: "Cats",
  description:
    "Meet the small group of resident Dollika Ragdolls — each chosen for health, temperament and quiet companionship.",
};

const statusTone: Record<string, "neutral" | "success" | "warning"> = {
  Breeding: "success",
  Future: "warning",
  Retired: "neutral",
};

export default function CatsPage() {
  // Searching and filtering is kept intentionally simple and runs client-side via URL-free form controls.
  return (
    <div className="container-page space-y-8 pt-6 md:space-y-10 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Resident cats
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          The Dollika cats.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          A considered, very limited group of Ragdolls who live alongside us at
          home. Each pairing is slow, deliberate and rooted in health,
          temperament and structure.
        </p>
      </div>

      <CatsFilters />

      <CatsGrid />
    </div>
  );
}

function CatsFilters() {
  return (
    <form className="card bg-white p-4 md:p-5">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="text-xs font-medium text-zinc-700 md:text-sm"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            placeholder="Search by name"
            className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="colour"
            className="text-xs font-medium text-zinc-700 md:text-sm"
          >
            Colour
          </label>
          <select
            id="colour"
            name="colour"
            className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-400"
            defaultValue=""
          >
            <option value="">Any colour</option>
            {catColours.map((colour) => (
              <option key={colour} value={colour}>
                {colour}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-zinc-700 md:text-sm">
            Status
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            {["Breeding", "Future", "Retired"].map((status) => (
              <label
                key={status}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-zinc-700"
              >
                <input
                  type="checkbox"
                  name="status"
                  value={status}
                  className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                />
                <span>{status}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-zinc-500">
        Filters are intentionally soft — if you cannot find what you are
        looking for, you are always welcome to{" "}
        <Link
          href="/contact"
          className="underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-500"
        >
          send us a quiet note
        </Link>
        .
      </p>
    </form>
  );
}

function CatsGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {cats.map((cat) => (
        <Link
          key={cat.slug}
          href={`/cats/${cat.slug}`}
          className="card-soft block overflow-hidden rounded-2xl border border-zinc-200"
        >
          <div className="relative aspect-[4/5] bg-zinc-100 overflow-hidden">
            <CatImage
              src={cat.heroImage}
              alt={cat.name}
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="transition-transform duration-300 ease-out hover:scale-[1.02]"
            />
          </div>
          <div className="space-y-1 px-4 pb-4 pt-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-serif text-base text-zinc-900">{cat.name}</p>
              <Badge tone={statusTone[cat.status] ?? "neutral"}>
                {cat.status}
              </Badge>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              {cat.colour} · {cat.sex}
            </p>
            <p className="text-xs text-zinc-600">
              {cat.shortDescription}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}

