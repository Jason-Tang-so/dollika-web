import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Dollika Ragdoll kittens, timings, visits and what to expect from the process.",
};

const faqs = [
  {
    question: "How far in advance should I join the waitlist?",
    answer:
      "Because we keep numbers intentionally low, we recommend joining the waitlist several months before you would ideally like a kitten. There is no obligation, and we will only contact you when there may be a suitable match.",
  },
  {
    question: "Can we visit before placing a reservation?",
    answer:
      "Where appropriate and once kittens are old enough, we may offer carefully managed visits for serious enquiries. Our priority is always the wellbeing of the cats and the calm of our home environment, so we balance in‑person meetings with photos, videos and transparent communication.",
  },
  {
    question: "Do you sell for breeding or show homes?",
    answer:
      "Our focus is on thoughtful, pet and companion homes. In very rare, pre‑discussed circumstances we may consider breeding or show‑adjacent homes, but this is not our default and will always involve a more detailed conversation.",
  },
  {
    question: "What does a Dollika kitten leave with?",
    answer:
      "Kittens leave with veterinary records, microchip details, a written contract, a familiar scent from home and tailored care notes for their first few weeks with you. We do not send generic packs; everything is written specifically for your household.",
  },
  {
    question: "Where in the UK are you based?",
    answer:
      "We are based in the UK and share precise location and travel details privately for security and privacy. If you are travelling from further afield, we can help you think through logistics in a calm, practical way.",
  },
];

export default function FaqPage() {
  return (
    <div className="container-page space-y-8 pt-6 md:space-y-10 md:pt-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
          Questions
        </p>
        <h1 className="font-serif text-3xl tracking-tight text-zinc-900 md:text-4xl">
          Gentle, honest answers.
        </h1>
        <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
          If you cannot see your question here, you are always welcome to send
          us a quiet, low‑pressure message. We prefer real conversations over
          scripts.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl border border-zinc-200 bg-white p-4 md:p-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span className="font-medium text-sm text-zinc-900">
                {item.question}
              </span>
              <span className="h-5 w-5 rounded-full border border-zinc-300 text-center text-xs leading-5 text-zinc-500 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}

