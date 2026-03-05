import type { TemperamentInput, TemperamentResult, TemperamentTag } from "./types";

const DISCLAIMER =
  "Illustrative guidance only. Not veterinary, medical, or genetic advice.";

const TAG_LABELS: Record<TemperamentTag, string> = {
  calm: "Calm",
  playful: "Playful",
  confident: "Confident",
  shy: "Shy",
  "people-oriented": "People-oriented",
  independent: "Independent",
  cuddly: "Cuddly",
  curious: "Curious",
};

/** Tags that often conflict for blending */
const CONFLICT_PAIRS: [TemperamentTag, TemperamentTag][] = [
  ["calm", "playful"],
  ["confident", "shy"],
  ["people-oriented", "independent"],
  ["cuddly", "independent"],
];

function intersect(a: TemperamentTag[], b: TemperamentTag[]): TemperamentTag[] {
  const setB = new Set(b);
  return a.filter((t) => setB.has(t));
}

function hasConflict(a: TemperamentTag[], b: TemperamentTag[]): boolean {
  const all = [...a, ...b];
  return CONFLICT_PAIRS.some(
    ([x, y]) => all.includes(x) && all.includes(y)
  );
}

export function runTemperamentEngine(input: TemperamentInput): TemperamentResult {
  const shared = intersect(input.parentATags, input.parentBTags);
  const conflicting = hasConflict(input.parentATags, input.parentBTags);
  const allTags = [...new Set([...input.parentATags, ...input.parentBTags])];

  const tendencies: string[] = [];
  if (shared.length > 0) {
    tendencies.push(
      `Likely stable tendencies: ${shared.map((t) => TAG_LABELS[t]).join(", ")} — often seen when both parents share these traits.`
    );
  }
  if (conflicting) {
    tendencies.push(
      "Temperament may show more variation — different traits from each parent can express in different situations."
    );
  }
  tendencies.push(
    "Kittens tend to benefit from calm, predictable handling in the first weeks; personality becomes clearer over time."
  );

  const watchOuts: string[] = [];
  if (input.parentATags.includes("shy") || input.parentBTags.includes("shy")) {
    watchOuts.push("One or both parents have shy tendencies — allow plenty of hiding and slow introductions.");
  }
  if (input.homeEnvironment === "busy") {
    watchOuts.push("Busy households may need extra quiet space and routine so a kitten can settle without overwhelm.");
  }
  if (watchOuts.length === 0) {
    watchOuts.push("Monitor stress signals (hiding, avoidance) and keep changes gradual.");
  }

  const firstWeeks: string[] = [
    "Provide a small, safe base room with litter, water, and a hiding spot.",
    "Limit handling to short, positive sessions; let the kitten approach you.",
    "Keep noise and new visitors minimal for the first few days.",
    "Use the same food and routine as the breeder where possible to reduce change.",
  ];

  const summary =
    "Blend insight based on selected parent temperament tags and optional home environment. Tendencies are illustrative, not predictive.";

  return {
    summary,
    details: [
      { title: "Likely tendencies", bullets: tendencies },
      { title: "Watch-outs", bullets: watchOuts },
      { title: "What to do in the first 2 weeks", bullets: firstWeeks },
    ],
    disclaimer: DISCLAIMER,
  };
}
