"use client";

import { useCallback, useState } from "react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";

type LabResultsPanelProps = {
  copyText: string;
  children: ReactNode;
  showPrint?: boolean;
};

export function LabResultsPanel({
  copyText,
  children,
  showPrint = false,
}: LabResultsPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!copyText.trim()) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }, [copyText]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
          Results
        </span>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleCopy}
            disabled={!copyText.trim()}
            aria-label="Copy results to clipboard"
          >
            {copied ? "Copied" : "Copy results"}
          </Button>
          {showPrint && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => window.print()}
              aria-label="Print results"
            >
              Print
            </Button>
          )}
        </div>
      </div>
      <div className="space-y-4 text-sm text-zinc-700">{children}</div>
    </div>
  );
}
