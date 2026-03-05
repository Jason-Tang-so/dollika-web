import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Waitlist",
  description:
    "Share a little about your home and preferences to join the quiet Dollika Ragdoll waitlist or ask a question.",
};

export default function ContactPage() {
  return (
    <div className="container-page space-y-8 pt-6 md:space-y-10 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Contact &amp; waitlist
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          A quiet way to say hello.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          This form is designed for calm, thoughtful introductions. There is no
          obligation and no automated mailing list — we respond personally, as
          soon as we are able.
        </p>
      </div>

      <ContactForm />
    </div>
  );
}

