"use client";

import { useCallback, useState } from "react";
import { LabToolLayout } from "@/components/ai/LabToolLayout";
import { LabResultsPanel } from "@/components/ai/LabResultsPanel";
import { Button } from "@/components/ui/Button";
import { runTemperamentEngine } from "@/lib/ai/temperamentEngine";
import type { TemperamentTag, HomeEnvironment } from "@/lib/ai/types";

const TAG_OPTIONS: { value: TemperamentTag; label: string }[] = [
  { value: "calm", label: "Calm" },
  { value: "playful", label: "Playful" },
  { value: "confident", label: "Confident" },
  { value: "shy", label: "Shy" },
  { value: "people-oriented", label: "People-oriented" },
  { value: "independent", label: "Independent" },
  { value: "cuddly", label: "Cuddly" },
  { value: "curious", label: "Curious" },
];

const DISCLAIMER =
  "Illustrative guidance only. Not veterinary, medical, or genetic advice.";

const inputClass =
  "h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-400 focus:ring-0";
const labelClass = "text-xs font-medium text-zinc-700 md:text-sm";

export default function TemperamentToolPage() {
  const [parentATags, setParentATags] = useState<TemperamentTag[]>([]);
  const [parentBTags, setParentBTags] = useState<TemperamentTag[]>([]);
  const [homeEnv, setHomeEnv] = useState<HomeEnvironment | "">("");
  const [result, setResult] = useState<ReturnType<typeof runTemperamentEngine> | null>(null);

  const toggleTag = (tag: TemperamentTag, which: "a" | "b") => {
    if (which === "a") {
      setParentATags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    } else {
      setParentBTags((prev) =>
        prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
      );
    }
  };

  const handleGenerate = useCallback(() => {
    setResult(
      runTemperamentEngine({
        parentATags,
        parentBTags,
        homeEnvironment: homeEnv === "quiet" || homeEnv === "busy" ? homeEnv : undefined,
      })
    );
  }, [parentATags, parentBTags, homeEnv]);

  const handleReset = useCallback(() => {
    setResult(null);
    setParentATags([]);
    setParentBTags([]);
    setHomeEnv("");
  }, []);

  const copyText = result
    ? [
        result.summary,
        "",
        ...result.details.flatMap((d) => [d.title, ...d.bullets]),
        "",
        result.disclaimer,
      ].join("\n")
    : "";

  const outputSection = result ? (
    <LabResultsPanel copyText={copyText}>
      <p className="text-zinc-600">{result.summary}</p>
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
    </LabResultsPanel>
  ) : (
    <p className="text-sm text-zinc-500">
      Select temperament tags for each parent, then select Generate.
    </p>
  );

  return (
    <LabToolLayout
      title="Temperament Blend Insight"
      subtitle="Likely tendencies and watch-outs when blending two parents’ temperament tags. Not predictive."
      disclaimer={DISCLAIMER}
      inputSection={
        <>
          <div className="space-y-2">
            <p className={labelClass} id="parent-a-tags">
              Parent A temperament tags
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-labelledby="parent-a-tags">
              {TAG_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-700 transition-colors has-[:checked]:border-zinc-400 has-[:checked]:bg-zinc-100"
                >
                  <input
                    type="checkbox"
                    checked={parentATags.includes(opt.value)}
                    onChange={() => toggleTag(opt.value, "a")}
                    className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className={labelClass} id="parent-b-tags">
              Parent B temperament tags
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-labelledby="parent-b-tags">
              {TAG_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-700 transition-colors has-[:checked]:border-zinc-400 has-[:checked]:bg-zinc-100"
                >
                  <input
                    type="checkbox"
                    checked={parentBTags.includes(opt.value)}
                    onChange={() => toggleTag(opt.value, "b")}
                    className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className={labelClass} id="home-env">
              Home environment (optional)
            </p>
            <div className="flex gap-4" role="radiogroup" aria-labelledby="home-env">
              <label className="inline-flex items-center gap-2 text-sm text-zinc-700">
                <input
                  type="radio"
                  name="homeEnv"
                  value=""
                  checked={homeEnv === ""}
                  onChange={() => setHomeEnv("")}
                  className="h-3.5 w-3.5 rounded-full border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                />
                Not specified
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-zinc-700">
                <input
                  type="radio"
                  name="homeEnv"
                  value="quiet"
                  checked={homeEnv === "quiet"}
                  onChange={() => setHomeEnv("quiet")}
                  className="h-3.5 w-3.5 rounded-full border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                />
                Quiet
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-zinc-700">
                <input
                  type="radio"
                  name="homeEnv"
                  value="busy"
                  checked={homeEnv === "busy"}
                  onChange={() => setHomeEnv("busy")}
                  className="h-3.5 w-3.5 rounded-full border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                />
                Busy
              </label>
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
