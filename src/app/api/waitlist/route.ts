import { NextResponse } from "next/server";
import { addToLocalWaitlist } from "@/lib/localWaitlistStore";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 },
      );
    }

    const payload = {
      name,
      email,
      phone: typeof body.phone === "string" ? body.phone.trim() : null,
      experience_level:
        typeof body.experience_level === "string"
          ? body.experience_level
          : null,
      budget_range:
        typeof body.budget_range === "string" ? body.budget_range : null,
      preferred_colour:
        typeof body.preferred_colour === "string"
          ? body.preferred_colour.trim()
          : null,
      has_children:
        typeof body.has_children === "string" ? body.has_children : null,
      message:
        typeof body.message === "string" ? body.message.trim() : null,
      submitted_at: new Date().toISOString(),
      source: "website",
    };

    if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/waitlist`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify([payload]),
      });

      if (!response.ok) {
        console.error("Supabase insert failed", await response.text());
        return NextResponse.json(
          { error: "Unable to save your details just now." },
          { status: 500 },
        );
      }

      const [record] = await response.json();

      return NextResponse.json(
        { ok: true, storage: "supabase", recordId: record?.id ?? null },
        { status: 201 },
      );
    }

    const localRecord = addToLocalWaitlist({
      name,
      email,
      phone: payload.phone ?? undefined,
      experience_level: payload.experience_level ?? undefined,
      budget_range: payload.budget_range ?? undefined,
      preferred_colour: payload.preferred_colour ?? undefined,
      has_children: payload.has_children ?? undefined,
      message: payload.message ?? undefined,
    });

    return NextResponse.json(
      { ok: true, storage: "local", recordId: localRecord.id },
      { status: 201 },
    );
  } catch (error) {
    console.error("Waitlist POST error", error);
    return NextResponse.json(
      { error: "Unexpected error while submitting your details." },
      { status: 500 },
    );
  }
}

