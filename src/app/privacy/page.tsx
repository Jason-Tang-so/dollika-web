import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Dollika handles your personal information when you enquire about Ragdoll kittens.",
};

export default function PrivacyPage() {
  return (
    <div className="container-page space-y-6 pt-6 md:space-y-8 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Privacy
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          How we handle your data.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          This page outlines, in plain language, how we collect, use and store
          information shared with us. It is written for clarity, not legal
          theatre.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
        <h2 className="font-serif text-xl text-zinc-900">
          What we collect
        </h2>
        <p className="text-sm text-zinc-600">
          When you use our contact or waitlist form, we collect the details you
          choose to share, such as your name, email address, phone number and a
          short description of your home and preferences. We use this
          information solely to understand whether we may have a suitable kitten
          for you, now or in the future.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 md:p-6">
          <h2 className="font-serif text-xl text-zinc-900">How we use it</h2>
          <p className="text-sm text-zinc-600">
            We use your information to respond to your enquiry, keep a quiet
            record of our conversations and, where appropriate, contact you
            about present or future litters that may be a good fit. We do not
            sell, rent or trade your details with third parties for marketing.
          </p>
        </div>
        <div className="space-y-2 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
          <h2 className="font-serif text-xl text-zinc-900">How long we keep it</h2>
          <p className="text-sm text-zinc-600">
            We retain waitlist information for as long as it is relevant to
            active or potential placements, or until you ask us to remove it.
            You can request deletion at any time and we will do so promptly,
            unless we are legally required to retain certain records.
          </p>
        </div>
      </div>

      <div className="space-y-2 rounded-2xl border border-zinc-200 bg-white p-5 md:p-6">
        <h2 className="font-serif text-xl text-zinc-900">Your choices</h2>
        <p className="text-sm text-zinc-600">
          You can ask to see, update or delete the information we hold about
          you at any time. To do so, simply contact us using the same email
          address you originally used and we will respond as soon as we can.
        </p>
      </div>
    </div>
  );
}

