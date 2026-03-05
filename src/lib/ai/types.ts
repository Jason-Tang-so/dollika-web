/**
 * Shared types for Dollika Lab engines.
 * All outputs use probabilistic language; no guarantees.
 */

export type DetailSection = {
  title: string;
  bullets: string[];
};

export type EngineResult = {
  summary: string;
  details: DetailSection[];
  disclaimer: string;
};

// ---- Colour Outcome Simulator ----
export type ColourPattern = "point" | "mitted" | "bicolor" | "lynx" | "tortie";
export type BaseColour = "seal" | "blue" | "chocolate" | "lilac";

export type ColourInput = {
  parentAPattern: ColourPattern;
  parentBPattern: ColourPattern;
  baseColour: BaseColour;
  possibleDilutionCarrier?: boolean;
  possibleLynxCarrier?: boolean;
};

export type ColourOutcome = {
  label: string;
  likelihood: "low" | "medium" | "high";
};

export type ColourResult = EngineResult & {
  outcomes: ColourOutcome[];
  explanation: string;
};

// ---- Temperament Blend ----
export type TemperamentTag =
  | "calm"
  | "playful"
  | "confident"
  | "shy"
  | "people-oriented"
  | "independent"
  | "cuddly"
  | "curious";

export type HomeEnvironment = "quiet" | "busy";

export type TemperamentInput = {
  parentATags: TemperamentTag[];
  parentBTags: TemperamentTag[];
  homeEnvironment?: HomeEnvironment;
};

export type TemperamentResult = EngineResult;

// ---- Compatibility Matcher ----
export type MatchInput = {
  hasChildren: boolean;
  workFromHome: boolean;
  firstTimeOwner: boolean;
  homeSize: "apartment" | "house";
  activityLevel: "low" | "medium" | "high";
  calmVsPlayful: "calm" | "balanced" | "playful";
};

export type MatchLevel = "low" | "medium" | "high";
export type MatchScoreDisplay = 1 | 2 | 3 | 4 | 5;

export type MatchResult = EngineResult & {
  scoreLevel: MatchLevel;
  scoreDisplay: MatchScoreDisplay;
  recommendedTags: string[];
};

// ---- Lineage Story ----
export type BreedingGoal =
  | "stronger structure"
  | "calmer temperament"
  | "richer coat"
  | "family-friendly"
  | "health focus"
  | "type refinement";

export type LineageInput = {
  parentAHighlights: string;
  parentBHighlights: string;
  breedingGoals: BreedingGoal[];
};

export type LineageResult = EngineResult & {
  pairingRationale: string;
  expectedFocusAreas: string[];
  ownerFacingDescription?: string;
};
