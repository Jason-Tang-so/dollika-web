import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Simple, human-readable terms for enquiries and kitten reservations with Dollika.",
};

export default function TermsPage() {
  return (
    <div className="container-page space-y-6 pt-6 md:space-y-8 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Terms
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          Quiet, clear expectations.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          These terms summarise, in plain language, how we work with potential
          kitten guardians. They sit alongside, but do not replace, any formal
          written contract we agree together.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
        <h2 className="font-serif text-xl text-zinc-900">
          Enquiries and reservations
        </h2>
        <p className="text-sm text-zinc-600">
          Submitting an enquiry or waitlist form does not create an obligation
          for either of us. A reservation is only in place once we have both
          agreed, in writing, to move forward and any agreed holding fee has
          been received.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 md:p-6">
          <h2 className="font-serif text-xl text-zinc-900">Welfare first</h2>
          <p className="text-sm text-zinc-600">
            We reserve the right to decline or withdraw from a placement if we
            feel it is not in the best interests of the kitten, even if a
            provisional reservation has been discussed. In such cases, any
            holding fee paid directly to us will be returned.
          </p>
        </div>
        <div className="space-y-2 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
          <h2 className="font-serif text-xl text-zinc-900">Contracts</h2>
          <p className="text-sm text-zinc-600">
            Final terms, including any health guarantees, neuter agreements or
            breeding restrictions, are set out in a written contract signed by
            both parties. Where this page differs from that agreement, the
            signed contract takes priority.
          </p>
        </div>
      </div>

      <div className="space-y-2 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
        <h2 className="font-serif text-xl text-zinc-900">Changes</h2>
        <p className="text-sm text-zinc-600">
          We may update these terms from time to time to reflect changes in how
          we work. Material changes will not apply retrospectively to existing
          signed contracts unless we both agree.
        </p>
      </div>
    </div>
  );
}

