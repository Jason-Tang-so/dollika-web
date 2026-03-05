import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookies",
  description:
    "How Dollika uses cookies and similar technologies on this website.",
};

export default function CookiesPage() {
  return (
    <div className="container-page space-y-6 pt-6 md:space-y-8 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Cookies
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          A minimal approach to cookies.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          This site is intentionally lightweight. If we use cookies at all, it
          is to keep the website running securely and to understand, in a very
          high-level way, how people find us.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
        <h2 className="font-serif text-xl text-zinc-900">
          Essential cookies
        </h2>
        <p className="text-sm text-zinc-600">
          We may use strictly necessary cookies to keep the site functioning,
          for example to route traffic or protect against malicious activity.
          These cookies do not track you across other websites.
        </p>
      </div>

      <div className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 md:p-6">
        <h2 className="font-serif text-xl text-zinc-900">
          Analytics and preferences
        </h2>
        <p className="text-sm text-zinc-600">
          If we introduce simple, privacy‑respecting analytics in the future, we
          will update this page and, where required, ask for your consent. We
          have no interest in invasive tracking or retargeting.
        </p>
      </div>
    </div>
  );
}

