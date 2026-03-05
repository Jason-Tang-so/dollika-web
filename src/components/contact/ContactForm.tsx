'use client';

import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

type FormState = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<FormState>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    if (!payload.name || !payload.email) {
      setError("Please provide at least your name and email address.");
      setStatus("idle");
      return;
    }

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Something went wrong. Please try again.");
      }

      setStatus("success");
      (event.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit just now. Please try again shortly.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-soft max-w-2xl space-y-6 bg-white p-5 md:p-6"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="name"
            className="text-xs font-medium text-zinc-700 md:text-sm"
          >
            Name<span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            required
            className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400"
            placeholder="Your name"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-xs font-medium text-zinc-700 md:text-sm"
          >
            Email<span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400"
            placeholder="you@example.com"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="text-xs font-medium text-zinc-700 md:text-sm"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400"
            placeholder="Optional, for time-sensitive updates"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="experience_level"
            className="text-xs font-medium text-zinc-700 md:text-sm"
          >
            Experience with cats
          </label>
          <select
            id="experience_level"
            name="experience_level"
            className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-400"
          >
            <option value="">Select one</option>
            <option value="first_time">First-time cat guardian</option>
            <option value="some_experience">Some experience</option>
            <option value="very_experienced">Very experienced</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="budget_range"
            className="text-xs font-medium text-zinc-700 md:text-sm"
          >
            Approximate budget range
          </label>
          <select
            id="budget_range"
            name="budget_range"
            className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors focus:border-zinc-400"
          >
            <option value="">Prefer not to say</option>
            <option value="standard">Standard pedigree budget</option>
            <option value="flexible">Flexible within reason</option>
          </select>
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="preferred_colour"
            className="text-xs font-medium text-zinc-700 md:text-sm"
          >
            Preferred colour / pattern
          </label>
          <input
            id="preferred_colour"
            name="preferred_colour"
            className="h-10 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400"
            placeholder="e.g. blue bicolor, open to others"
          />
        </div>
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-zinc-700 md:text-sm">
            Do you have children?
          </span>
          <div className="flex gap-3 text-sm text-zinc-700">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="has_children"
                value="yes"
                className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
              />
              <span>Yes</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="has_children"
                value="no"
                className="h-3.5 w-3.5 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900/10"
              />
              <span>No</span>
            </label>
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="text-xs font-medium text-zinc-700 md:text-sm"
        >
          Tell us a little about your home
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400"
          placeholder="Daily routines, other pets, work patterns, and anything else that feels important."
        />
      </div>

      {status === "success" ? (
        <p className="text-sm text-emerald-600">
          Thank you — your details have been received. We will respond
          personally as soon as we are able.
        </p>
      ) : null}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="flex items-center justify-between gap-4">
        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Submit to waitlist"}
        </Button>
        <p className="max-w-xs text-[11px] text-zinc-500">
          By submitting this form you consent to us storing your details for the
          purpose of contacting you about current or future Dollika kittens. We
          do not share your data with third parties for marketing.
        </p>
      </div>
    </form>
  );
}

