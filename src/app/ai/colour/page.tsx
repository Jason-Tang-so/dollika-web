"use client";

import { useCallback, useState } from "react";
import {
  LabToolLayout,
} from "@/components/ai/LabToolLayout";
import { LabResultsPanel } from "@/components/ai/LabResultsPanel";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { runColourEngine } from "@/lib/ai/colourEngine";
import type {
  BaseColour,
  ColourPattern,
} from "@/lib/ai/types";

const PATTERNS: { value: ColourPattern; label: string }[] = [
  { value: "point", label: "Point" },
  { value: "mitted", label: "Mitted" },
  { value: "bicolor", label: "Bicolor" },
  { value: "lynx", label: "Lynx" },
  { value: "tortie", label: "Tortie" },
];

const BASE_COLOURS: { value: BaseColour; label: string }[] = [
  { value: "seal", label: "Seal" },
  { value: "blue", label: "Blue" },
  { value: "chocolate", label: "Chocolate" },
  { value: "lilac", label: "Lilac" },
];

const DISCLAIMER =
  "Illustrative guidance only. Not veterinary, medical, or genetic advice.";

const inputClass =
  "h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-400 focus:ring-0";
const labelClass = "text-xs font-medium text-zinc-700 md:text-sm";

export default function ColourToolPage() {
  const [parentAPattern, setParentAPattern] = useState<ColourPattern>("point");
  const [parentBPattern, setParentBPattern] = useState<ColourPattern>("mitted");
  const [baseColour, setBaseColour] = useState<BaseColour>("seal");
  const [dilutionCarrier, setDilutionCarrier] = useState(false);
  const [lynxCarrier, setLynxCarrier] = useState(false);
  const [result, setResult] = useState<ReturnType<typeof runColourEngine> | null>(null);

  const handleGenerate = useCallback(() => {
    setResult(
      runColourEngine({
        parentAPattern,
        parentBPattern,
        baseColour,
        possibleDilutionCarrier: dilutionCarrier,
        possibleLynxCarrier: lynxCarrier,
      })
    );
  }, [parentAPattern, parentBPattern, baseColour, dilutionCarrier, lynxCarrier]);

  const handleReset = useCallback(() => {
    setResult(null);
    setParentAPattern("point");
    setParentBPattern("mitted");
    setBaseColour("seal");
    setDilutionCarrier(false);
    setLynxCarrier(false);
  }, []);

  const copyText = result
    ? [
        result.summary,
        "",
        "Possible outcomes:",
        ...result.outcomes.map((o) => `- ${o.label} (${o.likelihood})`),
        "",
        result.explanation,
        "",
        ...result.details.flatMap((d) => [d.title, ...d.bullets]),
      ].join("\n")
    : "";

  const outputSection = result ? (
    <LabResultsPanel copyText={copyText}>
      <p className="text-zinc-600">{result.summary}</p>
      <div className="space-y-2">
        <p className={labelClass}>Possible outcomes</p>
        <div className="flex flex-wrap gap-2">
          {result.outcomes.map((o) => (
            <Badge
              key={o.label}
              tone={o.likelihood === "high" ? "success" : o.likelihood === "medium" ? "neutral" : "warning"}
            >
              {o.label} — {o.likelihood}
            </Badge>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <p className={labelClass}>How this is estimated</p>
        <p className="text-zinc-600 text-sm">{result.explanation}</p>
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
    </LabResultsPanel>
  ) : (
    <p className="text-sm text-zinc-500">
      Choose parent patterns and base colour, then select Generate.
    </p>
  );

  return (
    <LabToolLayout
      title="Colour Outcome Simulator"
      subtitle="Possible colour and pattern outcomes from parent combinations. Outcomes and likelihoods are illustrative only."
      disclaimer={DISCLAIMER}
      inputSection={
        <>
          <div className="space-y-1.5">
            <label htmlFor="parent-a-pattern" className={labelClass}>
              Parent A colour pattern
            </label>
            <select
              id="parent-a-pattern"
              value={parentAPattern}
              onChange={(e) => setParentAPattern(e.target.value as ColourPattern)}
              className={inputClass}
            >
              {PATTERNS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="parent-b-pattern" className={labelClass}>
              Parent B colour pattern
            </label>
            <select
              id="parent-b-pattern"
              value={parentBPattern}
              onChange={(e) => setParentBPattern(e.target.value as ColourPattern)}
              className={inputClass}
            >
              {PATTERNS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="base-colour" className={labelClass}>
              Base colour
            </label>
            <select
              id="base-colour"
              value={baseColour}
              onChange={(e) => setBaseColour(e.target.value as BaseColour)}
              className={inputClass}
            >
              {BASE_COLOURS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="dilution-carrier"
                checked={dilutionCarrier}
                onChange={(e) => setDilutionCarrier(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                aria-describedby="dilution-desc"
              />
              <label htmlFor="dilution-carrier" className="text-sm text-zinc-700">
                Possible dilution carrier
              </label>
            </div>
            <p id="dilution-desc" className="text-[11px] text-zinc-500">
              May add low-likelihood dilute outcomes (e.g. blue/lilac).
            </p>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="lynx-carrier"
                checked={lynxCarrier}
                onChange={(e) => setLynxCarrier(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
                aria-describedby="lynx-desc"
              />
              <label htmlFor="lynx-carrier" className="text-sm text-zinc-700">
                Possible lynx carrier
              </label>
            </div>
            <p id="lynx-desc" className="text-[11px] text-zinc-500">
              May add low-likelihood lynx outcomes.
            </p>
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
