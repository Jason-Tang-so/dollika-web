import type { Cat } from "@/types/cats";

/**
 * Cat image paths under public/images/cats/<folder>/ — one JPEG per folder.
 * Filenames resolved from repo (do not rename files).
 */
const CAT_IMAGES: Record<string, string> = {
  cotton: "/images/cats/cotton/IMG_8039.jpeg",
  rhea: "/images/cats/rhea/IMG_9201.jpeg",
  hestia: "/images/cats/hestia/IMG_4767.jpeg",
  olivia: "/images/cats/olivia/IMG_5035.jpeg",
  iris: "/images/cats/iris/IMG_4775.jpeg",
  pearl: "/images/cats/pearl/IMG_4680.jpeg",
};

export const cats: Cat[] = [
  {
    slug: "cotton",
    name: "Cotton",
    colour: "Blue Bicolor",
    sex: "Female",
    status: "Breeding",
    shortDescription:
      "Soft, balanced queen with a gentle, people-focused nature and luminous blue eyes.",
    temperament:
      "Cotton is calm, observant, and endlessly patient. She prefers quiet, intentional interactions and settles easily in new environments, making her an anchor for the cattery.",
    highlights: [
      "Exceptional coat clarity with classic blue bicolor patterning",
      "Naturally confident with visitors and respectful with children",
      "Genetically screened with a strong, healthy lineage",
    ],
    heroImage: CAT_IMAGES.cotton,
    gallery: [CAT_IMAGES.cotton],
  },
  {
    slug: "rhea",
    name: "Rhea",
    colour: "Seal Lynx Bicolor",
    sex: "Female",
    status: "Breeding",
    shortDescription:
      "Striking lynx bicolor with a confident, sociable nature and expressive eyes.",
    temperament:
      "Rhea is outgoing and affectionate, with a playful side that balances her calm demeanour. She thrives in a busy home and enjoys being part of family life.",
    highlights: [
      "Clear seal lynx bicolor markings with excellent type",
      "People-oriented and adaptable temperament",
      "Health tested with full documentation",
    ],
    heroImage: CAT_IMAGES.rhea,
    gallery: [CAT_IMAGES.rhea],
  },
  {
    slug: "hestia",
    name: "Hestia",
    colour: "Blue Bicolor",
    sex: "Female",
    status: "Breeding",
    shortDescription:
      "A gentle blue bicolor queen with a serene presence and a love of quiet companionship.",
    temperament:
      "Hestia is calm and devoted, preferring soft interactions and a predictable routine. She bonds deeply with her people and is well suited to quieter households.",
    highlights: [
      "Classic blue bicolor with a soft, even coat",
      "Stable, reassuring temperament ideal for first-time owners",
      "Transparent health and genetic history",
    ],
    heroImage: CAT_IMAGES.hestia,
    gallery: [CAT_IMAGES.hestia],
  },
  {
    slug: "olivia",
    name: "Olivia",
    colour: "Blue Bicolor",
    sex: "Female",
    status: "Retired",
    shortDescription:
      "A dignified retired queen with a deeply affectionate, sofa-loving nature.",
    temperament:
      "Olivia is a classic Ragdoll in character: relaxed, trusting, and endlessly content to be close. She has settled beautifully into retirement and loves routine.",
    highlights: [
      "Lovely blue bicolor type; now enjoying retirement",
      "Exceptionally gentle and tolerant companion temperament",
      "Retired from breeding, living a quiet life with her family",
    ],
    heroImage: CAT_IMAGES.olivia,
    gallery: [CAT_IMAGES.olivia],
  },
  {
    slug: "iris",
    name: "Iris",
    colour: "Seal Bicolor",
    sex: "Female",
    status: "Breeding",
    shortDescription:
      "Thoughtful seal bicolor with a softly confident nature and a warm, engaging personality.",
    temperament:
      "Iris is composed and affectionate in equal measure. She enjoys being close by without demanding, and is exceptionally tolerant of handling and grooming.",
    highlights: [
      "Deep, even seal bicolor with excellent contrast",
      "Stable, unflappable temperament ideal for family homes",
      "Extensive health testing with transparent documentation",
    ],
    heroImage: CAT_IMAGES.iris,
    gallery: [CAT_IMAGES.iris],
  },
  {
    slug: "pearl",
    name: "Pearl",
    colour: "Seal Bicolor Diluted",
    sex: "Female",
    status: "Breeding",
    shortDescription:
      "A delicate diluted seal bicolor with a luminous coat and a sweet, curious nature.",
    temperament:
      "Pearl is gentle and inquisitive, with a soft voice and a tendency to follow her people. She adapts well to calm environments and enjoys gentle play.",
    highlights: [
      "Stunning diluted seal bicolor with a soft, glowing coat",
      "Friendly and approachable; suitable for gentle homes",
      "Full health screening and clear lineage",
    ],
    heroImage: CAT_IMAGES.pearl,
    gallery: [CAT_IMAGES.pearl],
  },
];

export function getCatBySlug(slug: string): Cat | undefined {
  return cats.find((cat) => cat.slug === slug);
}

export const catColours = Array.from(
  new Set(cats.map((cat) => cat.colour)),
).sort();
