import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cats, getCatBySlug } from "@/data/cats";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CatImage } from "@/components/ui/CatImage";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return cats.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const cat = getCatBySlug(params.slug);
  if (!cat) {
    return {
      title: "Cat not found",
    };
  }

  const previousImages = (await parent).openGraph?.images ?? [];

  return {
    title: cat.name,
    description: cat.shortDescription,
    openGraph: {
      title: cat.name,
      description: cat.shortDescription,
      images: [cat.heroImage, ...previousImages],
    },
  };
}

const statusCopy: Record<string, string> = {
  Breeding: "Currently part of our active breeding plans.",
  Future: "Growing up quietly; no immediate breeding plans.",
  Retired: "Now enjoying retirement in a carefully chosen home.",
};

export default function CatDetailPage({ params }: Props) {
  const cat = getCatBySlug(params.slug);

  if (!cat) {
    return notFound();
  }

  return (
    <div className="container-page space-y-8 pt-6 md:space-y-10 md:pt-8">
      <Link
        href="/cats"
        className="inline-flex items-center text-xs text-zinc-500 hover:text-zinc-800"
      >
        <span className="mr-1">←</span> Back to all cats
      </Link>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-start">
        <div className="space-y-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-zinc-100">
            <CatImage
              src={cat.heroImage}
              alt={cat.name}
              sizes="(min-width: 1024px) 40rem, 100vw"
            />
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {cat.gallery.map((src) => (
              <div
                key={src}
                className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100"
              >
                <CatImage
                  src={src}
                  alt={`${cat.name} gallery`}
                  sizes="(min-width: 1024px) 12rem, 33vw"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Dollika Ragdoll
            </p>
            <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
              {cat.name}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600">
              <span>{cat.colour}</span>
              <span>·</span>
              <span>{cat.sex}</span>
              <span>·</span>
              <Badge tone="neutral">{cat.status}</Badge>
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
              {cat.shortDescription}
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Temperament
            </p>
            <p className="text-sm leading-relaxed text-zinc-600">
              {cat.temperament}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Highlights
            </p>
            <ul className="space-y-2 text-sm text-zinc-600">
              {cat.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-[6px] h-[3px] w-3 rounded-full bg-zinc-300" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Status
            </p>
            <p className="text-sm text-zinc-700">{statusCopy[cat.status]}</p>
            <p className="text-xs text-zinc-500">
              For accurate, current availability, we always recommend a short,
              direct message rather than relying solely on website information.
            </p>
            <Link href="/contact">
              <Button variant="secondary" size="sm">
                Quietly enquire about future litters
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

