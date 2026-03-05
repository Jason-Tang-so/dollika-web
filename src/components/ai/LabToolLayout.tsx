"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type LabToolLayoutProps = {
  title: string;
  subtitle: string;
  disclaimer: string;
  inputSection: ReactNode;
  outputSection: ReactNode;
};

export function LabToolLayout({
  title,
  subtitle,
  disclaimer,
  inputSection,
  outputSection,
}: LabToolLayoutProps) {
  return (
    <div className="container-page space-y-6 pt-6 md:space-y-8 md:pt-8">
      <nav aria-label="Breadcrumb" className="text-sm">
        <Link
          href="/ai"
          className="text-zinc-500 transition-colors hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:ring-offset-2 rounded"
        >
          ← Dollika Lab
        </Link>
      </nav>

      <header className="space-y-2">
        <h1 className="font-serif text-2xl tracking-tight text-zinc-900 md:text-3xl">
          {title}
        </h1>
        <p className="text-sm text-zinc-600 max-w-xl">{subtitle}</p>
        <p className="text-xs text-zinc-500" role="note">
          {disclaimer}
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <aside
          className="space-y-4"
          aria-label="Inputs"
        >
          {inputSection}
        </aside>
        <section
          className="min-h-[12rem] rounded-2xl border border-zinc-200 bg-white p-5 md:p-6"
          aria-label="Results"
        >
          {outputSection}
        </section>
      </div>
    </div>
  );
}
