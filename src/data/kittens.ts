import type { CatStatus } from "@/types/cats";

export type KittenStatus = "Available" | "Reserved" | "Planned" | "Staying";

export type Kitten = {
  id: string;
  name: string;
  colour: string;
  status: KittenStatus;
  fromParents: string;
  estimatedGoHome?: string;
};

export type Litter = {
  code: string;
  title: string;
  born: string;
  theme: string;
  statusNote: string;
  kittens: Kitten[];
};

export const litters: Litter[] = [
  {
    code: "Luna-Theo-2026A",
    title: "Luna × Theo",
    born: "12 January 2026",
    theme: "Soft winter sky names",
    statusNote: "A small, carefully planned pairing focusing on calm, people-first homes.",
    kittens: [
      {
        id: "aurora-2026a",
        name: "Aurora",
        colour: "Blue Bicolor",
        status: "Reserved",
        fromParents: "Dollika Luna × Dollika Theo",
        estimatedGoHome: "Early April 2026",
      },
      {
        id: "marlow-2026a",
        name: "Marlow",
        colour: "Seal Point",
        status: "Available",
        fromParents: "Dollika Luna × Dollika Theo",
        estimatedGoHome: "Early April 2026",
      },
      {
        id: "isla-2026a",
        name: "Isla",
        colour: "Blue Lynx",
        status: "Staying",
        fromParents: "Dollika Luna × Dollika Theo",
      },
    ],
  },
  {
    code: "Planned-2026B",
    title: "Planned pairing",
    born: "Planned 2026",
    theme: "Soft botanical names",
    statusNote: "A quietly considered future litter with a very limited waitlist.",
    kittens: [
      {
        id: "planned-1",
        name: "Unnamed kitten 1",
        colour: "Blue Bicolor (expected)",
        status: "Planned",
        fromParents: "To be announced",
      },
      {
        id: "planned-2",
        name: "Unnamed kitten 2",
        colour: "Seal Point (expected)",
        status: "Planned",
        fromParents: "To be announced",
      },
    ],
  },
];

export const kittenStatuses: KittenStatus[] = [
  "Available",
  "Reserved",
  "Planned",
  "Staying",
];

