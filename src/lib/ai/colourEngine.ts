import type {
  ColourInput,
  ColourResult,
  ColourOutcome,
  BaseColour,
  ColourPattern,
} from "./types";

const DISCLAIMER =
  "Illustrative guidance only. Not veterinary, medical, or genetic advice.";

/**
 * Illustrative mapping: possible offspring patterns from two parent patterns.
 * Simplified for demo; real genetics are more complex.
 */
const PATTERN_COMBOS: Record<string, { outcome: string; likelihood: "low" | "medium" | "high" }[]> = {
  "point-point": [
    { outcome: "Point", likelihood: "high" },
    { outcome: "Mitted", likelihood: "low" },
  ],
  "point-mitted": [
    { outcome: "Point", likelihood: "medium" },
    { outcome: "Mitted", likelihood: "medium" },
  ],
  "point-bicolor": [
    { outcome: "Point", likelihood: "medium" },
    { outcome: "Mitted", likelihood: "low" },
    { outcome: "Bicolor", likelihood: "medium" },
  ],
  "point-lynx": [
    { outcome: "Lynx Point", likelihood: "high" },
    { outcome: "Point", likelihood: "medium" },
  ],
  "mitted-mitted": [
    { outcome: "Mitted", likelihood: "high" },
    { outcome: "Point", likelihood: "low" },
  ],
  "mitted-bicolor": [
    { outcome: "Mitted", likelihood: "medium" },
    { outcome: "Bicolor", likelihood: "medium" },
    { outcome: "Point", likelihood: "low" },
  ],
  "bicolor-bicolor": [
    { outcome: "Bicolor", likelihood: "high" },
    { outcome: "Mitted", likelihood: "low" },
  ],
  "bicolor-lynx": [
    { outcome: "Bicolor Lynx", likelihood: "medium" },
    { outcome: "Lynx Point", likelihood: "medium" },
  ],
  "lynx-lynx": [
    { outcome: "Lynx Point", likelihood: "high" },
    { outcome: "Point", likelihood: "low" },
  ],
};

function getPatternKey(a: ColourPattern, b: ColourPattern): string {
  const [p1, p2] = [a, b].sort();
  return `${p1}-${p2}`;
}

function getBaseLabel(base: BaseColour): string {
  const labels: Record<BaseColour, string> = {
    seal: "Seal",
    blue: "Blue",
    chocolate: "Chocolate",
    lilac: "Lilac",
  };
  return labels[base];
}

export function runColourEngine(input: ColourInput): ColourResult {
  const key = getPatternKey(input.parentAPattern, input.parentBPattern);
  const raw = PATTERN_COMBOS[key] ?? [
    { outcome: "Point", likelihood: "medium" },
    { outcome: "Mitted", likelihood: "low" },
    { outcome: "Bicolor", likelihood: "low" },
  ];

  const baseLabel = getBaseLabel(input.baseColour);
  const outcomes: ColourOutcome[] = raw.map((r) => ({
    label: `${baseLabel} ${r.outcome}`,
    likelihood: r.likelihood,
  }));

  // If lynx carrier possible, add lynx variants as possible (low) outcomes
  if (input.possibleLynxCarrier && input.parentAPattern !== "lynx" && input.parentBPattern !== "lynx") {
    const hasLynx = outcomes.some((o) => o.label.toLowerCase().includes("lynx"));
    if (!hasLynx) {
      outcomes.push({ label: `${baseLabel} Lynx Point`, likelihood: "low" });
    }
  }

  // Dilution: possible lilac/blue if carrier
  if (input.possibleDilutionCarrier && (input.baseColour === "seal" || input.baseColour === "chocolate")) {
    const dilute = input.baseColour === "seal" ? "Blue" : "Lilac";
    outcomes.push({
      label: `${dilute} (dilute — possible if carrier)`,
      likelihood: "low",
    });
  }

  const summary = `Possible colour outcomes for ${baseLabel} ${input.parentAPattern} × ${input.parentBPattern} pairing (illustrative).`;

  const explanation =
    "Outcomes are estimated from simplified, illustrative inheritance rules. " +
    "Actual results depend on genotype; only genetic testing can confirm carrier status. " +
    "Likelihood bands (low/medium/high) are approximate and for guidance only.";

  return {
    summary,
    outcomes,
    explanation,
    details: [
      {
        title: "How this is estimated",
        bullets: [
          "Parent pattern combinations are mapped to a small illustrative table of possible offspring patterns.",
          "Base colour (seal, blue, etc.) is applied to each pattern label.",
          "Optional “carrier” toggles may add low-likelihood outcomes (e.g. dilute, lynx) for awareness only.",
          "This tool does not replace genetic testing or breeder/veterinary advice.",
        ],
      },
    ],
    disclaimer: DISCLAIMER,
  };
}
