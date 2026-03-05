"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { LabToolLayout } from "@/components/ai/LabToolLayout";
import { LabResultsPanel } from "@/components/ai/LabResultsPanel";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { runMatchEngine } from "@/lib/ai/matchEngine";
import type { MatchInput } from "@/lib/ai/types";

const DISCLAIMER =
  "Illustrative guidance only. Not veterinary, medical, or genetic advice.";

const inputClass =
  "h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-400 focus:ring-0";
const labelClass = "text-xs font-medium text-zinc-700 md:text-sm";

export default function MatchToolPage() {
  const [hasChildren, setHasChildren] = useState(false);
  const [workFromHome, setWorkFromHome] = useState(false);
  const [firstTimeOwner, setFirstTimeOwner] = useState(false);
  const [homeSize, setHomeSize] = useState<"apartment" | "house">("house");
  const [activityLevel, setActivityLevel] = useState<"low" | "medium" | "high">("medium");
  const [calmVsPlayful, setCalmVsPlayful] = useState<"calm" | "balanced" | "playful">("balanced");
  const [result, setResult] = useState<ReturnType<typeof runMatchEngine> | null>(null);

  const handleGenerate = useCallback(() => {
    const input: MatchInput = {
      hasChildren,
      workFromHome,
      firstTimeOwner,
      homeSize,
      activityLevel,
      calmVsPlayful,
    };
    setResult(runMatchEngine(input));
  }, [hasChildren, workFromHome, firstTimeOwner, homeSize, activityLevel, calmVsPlayful]);

  const handleReset = useCallback(() => {
    setResult(null);
    setHasChildren(false);
    setWorkFromHome(false);
    setFirstTimeOwner(false);
    setHomeSize("house");
    setActivityLevel("medium");
    setCalmVsPlayful("balanced");
  }, []);

  const copyText = result
    ? [
        result.summary,
        "",
        ...result.details.flatMap((d) => [d.title, ...d.bullets]),
        "",
        "Recommended kitten temperament tags:",
        ...result.recommendedTags,
        "",
        result.disclaimer,
      ].join("\n")
    : "";

  const scoreLabel = result
    ? result.scoreLevel === "high"
      ? "High"
      : result.scoreLevel === "medium"
        ? "Medium"
        : "Low"
    : "";

  const outputSection = result ? (
    <LabResultsPanel copyText={copyText}>
      <p className="text-zinc-600">{result.summary}</p>
      <div className="space-y-2">
        <p className={labelClass}>Match score</p>
        <p className="font-serif text-2xl text-zinc-900">
          {result.scoreDisplay}/5 — {scoreLabel}
        </p>
      </div>
      {result.details.map((section) => (
        <div key={section.title} className="space-y-1.5">
          <p className={labelClass}>{section.title}</p>
          <ul className="list-none space-y-1 text-zinc-600">
            {section.bullets.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="space-y-2">
        <p className={labelClass}>Recommended kitten temperament tags</p>
        <div className="flex flex-wrap gap-2">
          {result.recommendedTags.map((tag) => (
            <Badge key={tag} tone="neutral">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
      <div className="pt-4 border-t border-zinc-200">
        <Link href="/contact">
          <Button variant="primary" size="sm">
            Join waitlist
          </Button>
        </Link>
      </div>
    </LabResultsPanel>
  ) : (
    <p className="text-sm text-zinc-500">
      Answer a few questions about your household and preference, then select Generate.
    </p>
  );

  return (
    <LabToolLayout
      title="Compatibility Matcher"
      subtitle="Rough match indication between your household and preferred kitten temperament. Conversation starter only."
      disclaimer={DISCLAIMER}
      inputSection={
        <>
          <div className="space-y-2">
            <p className={labelClass}>Household</p>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm text-zinc-700">
                <input
                  type="checkbox"
                  checked={hasChildren}
                  onChange={(e) => setHasChildren(e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                />
                Has children
              </label>
              <label className="flex items-center gap-2 text-sm text-zinc-700">
                <input
                  type="checkbox"
                  checked={workFromHome}
                  onChange={(e) => setWorkFromHome(e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                />
                Work from home
              </label>
              <label className="flex items-center gap-2 text-sm text-zinc-700">
                <input
                  type="checkbox"
                  checked={firstTimeOwner}
                  onChange={(e) => setFirstTimeOwner(e.target.checked)}
                  className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                />
                First-time owner
              </label>
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="home-size" className={labelClass}>
              Home size
            </label>
            <select
              id="home-size"
              value={homeSize}
              onChange={(e) => setHomeSize(e.target.value as "apartment" | "house")}
              className={inputClass}
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="activity-level" className={labelClass}>
              Activity level
            </label>
            <select
              id="activity-level"
              value={activityLevel}
              onChange={(e) => setActivityLevel(e.target.value as "low" | "medium" | "high")}
              className={inputClass}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="calm-playful" className={labelClass}>
              Preference: calm vs playful
            </label>
            <select
              id="calm-playful"
              value={calmVsPlayful}
              onChange={(e) => setCalmVsPlayful(e.target.value as "calm" | "balanced" | "playful")}
              className={inputClass}
            >
              <option value="calm">Calm</option>
              <option value="balanced">Balanced</option>
              <option value="playful">Playful</option>
            </select>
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
