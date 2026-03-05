import type { LineageInput, LineageResult, BreedingGoal } from "./types";

const DISCLAIMER =
  "Illustrative guidance only. Not veterinary, medical, or genetic advice.";

const GOAL_LABELS: Record<BreedingGoal, string> = {
  "stronger structure": "stronger structure",
  "calmer temperament": "calmer temperament",
  "richer coat": "richer coat",
  "family-friendly": "family-friendly placement",
  "health focus": "health focus",
  "type refinement": "type refinement",
};

function buildRationale(input: LineageInput): string {
  const goals = input.breedingGoals.length > 0
    ? input.breedingGoals.map((g) => GOAL_LABELS[g]).join(", ")
    : "general health and temperament";
  const a = input.parentAHighlights.trim() || "strong lines and careful selection";
  const b = input.parentBHighlights.trim() || "complementary qualities";
  return (
    `This pairing brings together ${a} with ${b}. ` +
    `The breeding focus is on ${goals}. ` +
    `Outcomes are not guaranteed; kittens may show a range of traits. ` +
    `We prioritise health testing and transparent documentation for all our cats.`
  );
}

function buildFocusAreas(input: LineageInput): string[] {
  const areas: string[] = [];
  if (input.breedingGoals.includes("calmer temperament")) {
    areas.push("Possible tendency toward calm, relaxed behaviour with consistent handling.");
  }
  if (input.breedingGoals.includes("stronger structure") || input.breedingGoals.includes("type refinement")) {
    areas.push("Attention to type and structure in line with breed standards.");
  }
  if (input.breedingGoals.includes("richer coat")) {
    areas.push("Coat quality and grooming needs may be a focus in early development.");
  }
  if (input.breedingGoals.includes("family-friendly")) {
    areas.push("Socialisation aimed at confident, people-oriented kittens suitable for family homes.");
  }
  if (input.breedingGoals.includes("health focus")) {
    areas.push("Health screening and responsible breeding practice underpin this pairing.");
  }
  const fallback = "General focus on welfare, socialisation, and a smooth transition to new homes.";
  while (areas.length < 3) {
    areas.push(fallback);
  }
  return areas.slice(0, 3);
}

function buildOwnerDescription(input: LineageInput): string {
  const goals = input.breedingGoals.length > 0
    ? input.breedingGoals.map((g) => GOAL_LABELS[g]).join(", ")
    : "health and temperament";
  return (
    `A thoughtfully planned pairing with emphasis on ${goals}. ` +
    `Kittens from this line are raised in our home with daily handling and a calm routine. ` +
    `We provide written care notes and ongoing support. Illustrative description — exact outcomes vary.`
  );
}

export function runLineageEngine(input: LineageInput): LineageResult {
  const pairingRationale = buildRationale(input);
  const expectedFocusAreas = buildFocusAreas(input);
  const ownerFacingDescription = buildOwnerDescription(input);

  const summary =
    "Pairing rationale and expected focus areas based on parent highlights and breeding goals. For storytelling and transparency only; not predictive.";

  return {
    summary,
    pairingRationale,
    expectedFocusAreas,
    ownerFacingDescription,
    details: [
      {
        title: "Expected focus areas",
        bullets: expectedFocusAreas,
      },
    ],
    disclaimer: DISCLAIMER,
  };
}
