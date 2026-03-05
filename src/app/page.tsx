import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PageSection } from "@/components/layout/PageSection";
import { CatImage } from "@/components/ui/CatImage";
import { cats } from "@/data/cats";

const HOME_PAGE_BACKGROUND_IMAGE = "/images/cats/background/IMG_5011.jpeg";

/** Set true to verify full-page background is visible (image 60–80% opacity, no overlay). */
const DEBUG_BG = true;

export default function Home() {
  const featured = cats.slice(0, 3);

  return (
    <div className="relative isolate min-h-screen">
      {/* Full-page background — behind all content; stacking context from isolate keeps -z-10 visible above body */}
      <div
        className="absolute inset-0 min-h-full -z-10 pointer-events-none"
        aria-hidden
      >
        <div className="absolute inset-0 -m-[10%] overflow-hidden">
          <div
            className={`absolute inset-0 ${DEBUG_BG ? "blur-0" : "blur-2xl"}`}
          >
            <Image
              src={HOME_PAGE_BACKGROUND_IMAGE}
              alt=""
              fill
              className={`object-cover scale-110 ${DEBUG_BG ? "opacity-70" : "opacity-[0.26]"}`}
              sizes="100vw"
              priority
            />
          </div>
          {DEBUG_BG ? (
            <div className="absolute inset-0 bg-white/0" />
          ) : (
            <>
              <div className="absolute inset-0 bg-white/70" />
              <div
                className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-white/80"
                aria-hidden
              />
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_40%,rgba(255,255,255,0.25)_100%)]"
                aria-hidden
              />
            </>
          )}
        </div>
      </div>

      <div className="relative z-0 space-y-10 md:space-y-16">
        {/* Hero — layout unchanged */}
        <section className="container-page pt-10 md:pt-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
          <div className="space-y-6">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              UK Boutique Ragdoll Cattery
            </p>
            <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
              Calm, considered Ragdolls raised with intention.
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-zinc-600 md:text-base">
              Dollika is a small, quietly run cattery in the UK, focused on
              health-first pairings, stable temperament and a transparent,
              human approach to matching kittens with the right homes.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/kittens">
                <Button variant="primary">View kittens &amp; waitlist</Button>
              </Link>
              <Link href="/cats">
                <Button variant="secondary">Meet our cats</Button>
              </Link>
            </div>
            <p className="text-xs text-zinc-500">
              Limited, thoughtfully planned litters. No mailing lists, no
              urgency — just considered placement.
            </p>
          </div>

          <div className="card-soft relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-200 shadow-sm">
            {featured[0] ? (
              <CatImage
                src={featured[0].heroImage}
                alt={featured[0].name}
                sizes="(min-width: 768px) 40vw, 100vw"
                priority
              />
            ) : (
              <div className="absolute inset-0 bg-zinc-100 flex items-center justify-center">
                <span className="text-xs text-zinc-400">Photo</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Value cards — transparent section; only card surface has fill */}
      <section className="container-page">
        <div className="card grid gap-6 bg-white/95 p-6 md:grid-cols-3 md:gap-8 md:p-8">
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Health First
            </p>
            <p className="text-sm leading-relaxed text-zinc-600">
              Genetic screening, responsible pairing and transparent veterinary
              histories underpin every decision we make.
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Temperament
            </p>
            <p className="text-sm leading-relaxed text-zinc-600">
              Calm, stable companions raised in our home with daily handling,
              gentle desensitisation and quiet structure.
            </p>
          </div>
          <div className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
              Transparency
            </p>
            <p className="text-sm leading-relaxed text-zinc-600">
              Open communication, honest timelines and clear, written
              information at every stage of your journey.
            </p>
          </div>
        </div>
      </section>

      {/* Featured cats */}
      <PageSection
        eyebrow="Resident cats"
        title="A small, carefully curated cattery."
        description="We live with a very limited number of cats so that each individual receives calm, consistent attention."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((cat) => (
            <Link
              key={cat.slug}
              href={`/cats/${cat.slug}`}
              className="card-soft block overflow-hidden rounded-2xl border border-zinc-200 bg-white/95"
            >
              <div className="relative aspect-[4/5] bg-zinc-100 overflow-hidden">
                <CatImage
                  src={cat.heroImage}
                  alt={cat.name}
                  sizes="(min-width: 1024px) 20rem, 100vw"
                  className="transition-transform duration-300 ease-out hover:scale-[1.02]"
                />
              </div>
              <div className="space-y-1 px-4 pb-4 pt-4">
                <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                  {cat.colour}
                </p>
                <p className="font-serif text-base text-zinc-900">
                  {cat.name}
                </p>
                <p className="text-xs text-zinc-600">{cat.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </PageSection>

      {/* AI lab teaser */}
      <PageSection
        eyebrow="Dollika Lab"
        title="Quiet tools for thoughtful planning."
        description="We built a small, private AI playground to help you think through names and first-week care — no sign-up, no data sharing."
      >
        <div className="card-soft flex flex-col items-start gap-6 bg-white/95 p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div className="max-w-xl space-y-3">
            <p className="text-sm text-zinc-600">
              Use the Dollika Lab to explore calm, meaningful kitten names and
              a gentle, printable first-seven-days checklist tailored to your
              household.
            </p>
            <p className="text-xs text-zinc-500">
              The tools are opinionated and simple, designed to complement —
              never replace — professional veterinary guidance.
            </p>
          </div>
          <Link href="/ai">
            <Button variant="secondary">Open Dollika Lab</Button>
          </Link>
        </div>
      </PageSection>
      </div>
    </div>
  );
}

