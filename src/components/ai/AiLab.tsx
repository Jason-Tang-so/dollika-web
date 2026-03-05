'use client';

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";

function generateNames(colour: string, personality: string): string[] {
  const baseColour = colour.trim().toLowerCase();
  const personalityWords = personality
    .split(/[,\s]+/)
    .map((w) => w.trim())
    .filter(Boolean);

  const softStems = [
    "Lumi",
    "Mara",
    "Isla",
    "Nova",
    "Sora",
    "Milo",
    "Auri",
    "Fable",
    "Nori",
    "Runa",
  ];

  const colourHints: string[] = [];
  if (baseColour.includes("blue")) colourHints.push("Sky", "Frost");
  if (baseColour.includes("seal")) colourHints.push("Cedar", "Cove");
  if (baseColour.includes("lynx")) colourHints.push("Lynx", "Thyme");
  if (!colourHints.length) colourHints.push("Cloud", "Willow");

  const moodHints = personalityWords.length
    ? personalityWords.slice(0, 3).map((w) => {
        const cleaned = w.replace(/[^a-zA-Z]/g, "");
        return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
      })
    : ["Quiet", "Soft", "Gentle"];

  const names = new Set<string>();

  for (let i = 0; i < softStems.length && names.size < 10; i++) {
    const stem = softStems[i];
    const hint = colourHints[i % colourHints.length];
    const mood = moodHints[i % moodHints.length];

    names.add(`${stem}`);
    names.add(`${stem} ${hint}`);
    names.add(`${stem} ${mood}`);
    if (names.size >= 10) break;
  }

  return Array.from(names).slice(0, 10);
}

type CareInput = {
  firstTime: string;
  hasChildren: string;
};

const baseChecklist = [
  {
    dayRange: "Before arrival",
    items: [
      "Prepare a quiet room with a door that can close, including litter tray, water and a soft, low bed.",
      "Set up one or two safe vertical spaces (low shelves, sturdy chair, or a simple cat tree).",
      "Choose a consistent feeding station away from the litter tray.",
    ],
  },
  {
    dayRange: "Day 1–2",
    items: [
      "Keep your kitten in their safe room; allow them to explore at their own pace.",
      "Offer small, frequent meals and fresh water; do not change food suddenly.",
      "Keep visitors to a minimum and speak softly around the kitten.",
    ],
  },
  {
    dayRange: "Day 3–4",
    items: [
      "Introduce short supervised visits to one additional room.",
      "Begin a gentle play routine twice a day with a wand toy.",
      "Observe litter tray habits and note any changes or concerns.",
    ],
  },
  {
    dayRange: "Day 5–7",
    items: [
      "Gradually extend access to more of the home if your kitten is coping well.",
      "Introduce grooming in very short, positive sessions.",
      "Confirm your first vet check appointment and prepare questions.",
    ],
  },
];

function buildCarePlan({ firstTime, hasChildren }: CareInput) {
  const sections = baseChecklist.map((section) => ({ ...section }));

  if (firstTime === "yes") {
    sections[0].items.push(
      "Read through your breeder’s written guide fully before arrival and keep it accessible.",
    );
    sections[1].items.push(
      "Keep a small notebook for questions to discuss with your vet or breeder.",
    );
  }

  if (hasChildren === "yes") {
    sections[0].items.push(
      "Agree simple household rules with children (no picking up without help, no chasing, quiet voices).",
    );
    sections[1].items.push(
      "Supervise all early interactions and keep sessions short and calm.",
    );
    sections[2].items.push(
      "Gently involve children in care (refreshing water, quiet play) with clear boundaries.",
    );
  }

  return sections;
}

export function AiLab() {
  const [colour, setColour] = useState("");
  const [personality, setPersonality] = useState("");

  const [firstTime, setFirstTime] = useState("");
  const [children, setChildren] = useState("");

  const names = useMemo(
    () => generateNames(colour, personality),
    [colour, personality],
  );

  const carePlan = useMemo(
    () => buildCarePlan({ firstTime, hasChildren: children }),
    [firstTime, children],
  );

  return (
    <div className="container-page space-y-10 pt-6 md:space-y-12 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Dollika Lab
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          Quiet, opinionated tools.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          Simple, private helpers to support your own thinking. No accounts, no
          data sharing — everything runs here in your browser.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Name generator */}
        <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
          <div className="space-y-1.5">
            <h2 className="font-serif text-xl text-zinc-900">
              Kitten name generator
            </h2>
            <p className="text-sm text-zinc-600">
              Gently biased towards soft, Nordic‑feeling names with a calm,
              minimal mood.
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <label
                htmlFor="ai_colour"
                className="text-xs font-medium text-zinc-700 md:text-sm"
              >
                Colour
              </label>
              <input
                id="ai_colour"
                value={colour}
                onChange={(e) => setColour(e.target.value)}
                placeholder="e.g. blue bicolor"
                className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="ai_personality"
                className="text-xs font-medium text-zinc-700 md:text-sm"
              >
                Personality keywords
              </label>
              <input
                id="ai_personality"
                value={personality}
                onChange={(e) => setPersonality(e.target.value)}
                placeholder="e.g. calm, curious, people-focused"
                className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">
              Suggested names
            </p>
            <ul className="grid gap-2 text-sm text-zinc-800 md:grid-cols-2">
              {names.map((name) => (
                <li
                  key={name}
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 px-3 py-2"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Care plan */}
        <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
          <div className="space-y-1.5">
            <h2 className="font-serif text-xl text-zinc-900">
              First 7 days care plan
            </h2>
            <p className="text-sm text-zinc-600">
              A printable, gently opinionated checklist you can adapt for your
              own home.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-zinc-700 md:text-sm">
                Are you a first‑time cat guardian?
              </span>
              <div className="flex gap-3 text-sm text-zinc-700">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="first_time"
                    value="yes"
                    checked={firstTime === "yes"}
                    onChange={(e) => setFirstTime(e.target.value)}
                    className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                  />
                  <span>Yes</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="first_time"
                    value="no"
                    checked={firstTime === "no"}
                    onChange={(e) => setFirstTime(e.target.value)}
                    className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                  />
                  <span>No</span>
                </label>
              </div>
            </div>
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-zinc-700 md:text-sm">
                Will there be children in the home?
              </span>
              <div className="flex gap-3 text-sm text-zinc-700">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="children"
                    value="yes"
                    checked={children === "yes"}
                    onChange={(e) => setChildren(e.target.value)}
                    className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                  />
                  <span>Yes</span>
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="children"
                    value="no"
                    checked={children === "no"}
                    onChange={(e) => setChildren(e.target.value)}
                    className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                  />
                  <span>No</span>
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 print-area">
            {carePlan.map((section) => (
              <div key={section.dayRange} className="space-y-1.5">
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-500">
                  {section.dayRange}
                </p>
                <ul className="space-y-1.5 text-sm text-zinc-700">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-[6px] h-[3px] w-3 rounded-full bg-zinc-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => window.print()}
            >
              Print checklist
            </Button>
            <p className="max-w-xs text-[11px] text-zinc-500">
              This tool does not replace veterinary advice. Always follow the
              guidance of your breeder and registered vet if it differs from
              suggestions here.
            </p>
          </div>
        </section>
      </div>

      <p className="text-[11px] text-zinc-500">
        Disclaimer: These tools are illustrative only and do not constitute
        medical, behavioural or legal advice. They are intended to support your
        own judgment and conversations with qualified professionals.
      </p>
    </div>
  );
}

