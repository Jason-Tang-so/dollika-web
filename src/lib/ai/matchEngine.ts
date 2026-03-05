import type {
  MatchInput,
  MatchResult,
  MatchLevel,
  MatchScoreDisplay,
} from "./types";

const DISCLAIMER =
  "Illustrative guidance only. Not veterinary, medical, or genetic advice.";

/**
 * Simple weighted scoring. Tune these for desired behaviour.
 * Higher weight = more impact on score.
 */
const WEIGHTS = {
  hasChildren: 8,
  workFromHome: 10,
  firstTimeOwner: 6,
  homeSizeHouse: 6,
  activityLow: 4,
  activityHigh: -2,
  calmPreference: 8,
  playfulPreference: -4,
} as const;

const MAX_SCORE = 50;
const MIN_SCORE = 0;

function scoreMatch(input: MatchInput): number {
  let s = 25; // baseline
  if (input.hasChildren) s += WEIGHTS.hasChildren;
  if (input.workFromHome) s += WEIGHTS.workFromHome;
  if (input.firstTimeOwner) s += WEIGHTS.firstTimeOwner;
  if (input.homeSize === "house") s += WEIGHTS.homeSizeHouse;
  if (input.activityLevel === "low") s += WEIGHTS.activityLow;
  if (input.activityLevel === "high") s += WEIGHTS.activityHigh;
  if (input.calmVsPlayful === "calm") s += WEIGHTS.calmPreference;
  if (input.calmVsPlayful === "playful") s += WEIGHTS.playfulPreference;
  return Math.max(MIN_SCORE, Math.min(MAX_SCORE, s));
}

function scoreToLevel(score: number): MatchLevel {
  if (score >= 38) return "high";
  if (score >= 28) return "medium";
  return "low";
}

function scoreToDisplay(score: number): MatchScoreDisplay {
  if (score >= 40) return 5;
  if (score >= 32) return 4;
  if (score >= 24) return 3;
  if (score >= 16) return 2;
  return 1;
}

function getRecommendedTags(input: MatchInput): string[] {
  const tags: string[] = [];
  if (input.hasChildren) tags.push("people-oriented", "calm");
  if (input.workFromHome) tags.push("sociable", "curious");
  if (input.firstTimeOwner) tags.push("confident", "calm");
  if (input.homeSize === "apartment") tags.push("calm", "adaptable");
  if (input.activityLevel === "low") tags.push("calm", "cuddly");
  if (input.activityLevel === "high") tags.push("playful", "curious");
  if (input.calmVsPlayful === "calm") tags.push("calm", "cuddly");
  if (input.calmVsPlayful === "playful") tags.push("playful", "curious");
  return [...new Set(tags)].slice(0, 6);
}

function getWhyBullets(input: MatchInput, level: MatchLevel): string[] {
  const bullets: string[] = [];
  if (input.workFromHome) {
    bullets.push("Working from home often allows more time for gradual bonding and routine.");
  }
  if (input.hasChildren) {
    bullets.push("Households with children tend to suit cats with people-oriented, calm tendencies when introductions are done gently.");
  }
  if (input.firstTimeOwner) {
    bullets.push("First-time owners may find a confident, calm kitten easier to support through the settling period.");
  }
  if (input.homeSize === "house") {
    bullets.push("A house can offer more space for quiet zones and vertical territory.");
  }
  if (input.calmVsPlayful === "calm") {
    bullets.push("A preference for calm aligns with Ragdoll tendencies toward relaxed companionship.");
  }
  if (level === "low" && bullets.length < 3) {
    bullets.push("Consider discussing your setup with a breeder to find the best fit.");
  }
  return bullets.length > 0 ? bullets : ["Your inputs suggest a possible fit; a breeder can help refine placement."];
}

export function runMatchEngine(input: MatchInput): MatchResult {
  const rawScore = scoreMatch(input);
  const scoreLevel = scoreToLevel(rawScore);
  const scoreDisplay = scoreToDisplay(rawScore);
  const recommendedTags = getRecommendedTags(input);
  const whyBullets = getWhyBullets(input, scoreLevel);

  const levelLabel = scoreLevel === "high" ? "High" : scoreLevel === "medium" ? "Medium" : "Low";
  const summary = `Match indication: ${levelLabel} (approx. ${scoreDisplay}/5). Illustrative only — a breeder can help confirm fit.`;

  return {
    summary,
    scoreLevel,
    scoreDisplay,
    recommendedTags,
    details: [
      { title: "Why this match", bullets: whyBullets },
    ],
    disclaimer: DISCLAIMER,
  };
}
