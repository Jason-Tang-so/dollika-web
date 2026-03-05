"use client";

import { useCallback, useState } from "react";
import { LabToolLayout } from "@/components/ai/LabToolLayout";
import { LabResultsPanel } from "@/components/ai/LabResultsPanel";
import { Button } from "@/components/ui/Button";
import { runLineageEngine } from "@/lib/ai/lineageEngine";
import type { BreedingGoal } from "@/lib/ai/types";

const GOAL_OPTIONS: { value: BreedingGoal; label: string }[] = [
  { value: "stronger structure", label: "Stronger structure" },
  { value: "calmer temperament", label: "Calmer temperament" },
  { value: "richer coat", label: "Richer coat" },
  { value: "family-friendly", label: "Family-friendly" },
  { value: "health focus", label: "Health focus" },
  { value: "type refinement", label: "Type refinement" },
];

const DISCLAIMER =
  "Illustrative guidance only. Not veterinary, medical, or genetic advice.";

const inputClass =
  "w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-0";
const labelClass = "text-xs font-medium text-zinc-700 md:text-sm";

export default function LineageToolPage() {
  const [parentAHighlights, setParentAHighlights] = useState("");
  const [parentBHighlights, setParentBHighlights] = useState("");
  const [breedingGoals, setBreedingGoals] = useState<BreedingGoal[]>([]);
  const [result, setResult] = useState<ReturnType<typeof runLineageEngine> | null>(null);

  const toggleGoal = (goal: BreedingGoal) => {
    setBreedingGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const handleGenerate = useCallback(() => {
    setResult(
      runLineageEngine({
        parentAHighlights,
        parentBHighlights,
        breedingGoals,
      })
    );
  }, [parentAHighlights, parentBHighlights, breedingGoals]);

  const handleReset = useCallback(() => {
    setResult(null);
    setParentAHighlights("");
    setParentBHighlights("");
    setBreedingGoals([]);
  }, []);

  const copyText = result
    ? [
        result.summary,
        "",
        "Pairing rationale:",
        result.pairingRationale,
        "",
        "Expected focus areas:",
        ...result.expectedFocusAreas,
        "",
        result.ownerFacingDescription ?? "",
        "",
        result.disclaimer,
      ].join("\n")
    : "";

  const outputSection = result ? (
    <LabResultsPanel copyText={copyText}>
      <p className="text-zinc-600">{result.summary}</p>
      <div className="space-y-2">
        <p className={labelClass}>Pairing rationale</p>
        <p className="text-zinc-600">{result.pairingRationale}</p>
      </div>
      <div className="space-y-1.5">
        <p className={labelClass}>Expected focus areas</p>
        <ul className="list-none space-y-1 text-zinc-600">
          {result.expectedFocusAreas.map((area) => (
            <li key={area} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300" />
              <span>{area}</span>
            </li>
          ))}
        </ul>
      </div>
      {result.ownerFacingDescription && (
        <div className="space-y-2 pt-2 border-t border-zinc-200">
          <p className={labelClass}>Owner-facing description (copy-friendly)</p>
          <p className="text-zinc-600">{result.ownerFacingDescription}</p>
        </div>
      )}
    </LabResultsPanel>
  ) : (
    <p className="text-sm text-zinc-500">
      Add parent highlights and breeding goals, then select Generate.
    </p>
  );

  return (
    <LabToolLayout
      title="Lineage Story Generator"
      subtitle="Pairing rationale and expected focus areas from parent highlights and breeding goals. For storytelling and transparency."
      disclaimer={DISCLAIMER}
      inputSection={
        <>
          <div className="space-y-1.5">
            <label htmlFor="parent-a-highlights" className={labelClass}>
              Parent A highlights (text)
            </label>
            <textarea
              id="parent-a-highlights"
              value={parentAHighlights}
              onChange={(e) => setParentAHighlights(e.target.value)}
              rows={3}
              className={inputClass}
              placeholder="e.g. exceptional coat, calm nature"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="parent-b-highlights" className={labelClass}>
              Parent B highlights (text)
            </label>
            <textarea
              id="parent-b-highlights"
              value={parentBHighlights}
              onChange={(e) => setParentBHighlights(e.target.value)}
              rows={3}
              className={inputClass}
              placeholder="e.g. strong type, people-oriented"
            />
          </div>
          <div className="space-y-2">
            <p className={labelClass} id="breeding-goals">
              Breeding goals
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-labelledby="breeding-goals">
              {GOAL_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-700 transition-colors has-[:checked]:border-zinc-400 has-[:checked]:bg-zinc-100"
                >
                  <input
                    type="checkbox"
                    checked={breedingGoals.includes(opt.value)}
                    onChange={() => toggleGoal(opt.value)}
                    className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" onClick={handleGenerate}>
              Generate
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={handleReset}>
              Reset
            </Button>
          </div>
        </>
      }
      outputSection={outputSection}
    />
  );
}
