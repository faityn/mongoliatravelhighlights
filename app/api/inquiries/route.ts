import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "../../lib/supabase";

type InquiryInput = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  phone?: unknown;
  tour_title?: unknown;
  departure?: unknown;
  travelers?: unknown;
};

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export async function POST(request: Request) {
  let input: InquiryInput;
  try {
    input = (await request.json()) as InquiryInput;
  } catch {
    return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 });
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return NextResponse.json({ error: "Request body must be a JSON object." }, { status: 400 });
  }

  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : null;
  const tourTitle = typeof input.tour_title === "string" ? input.tour_title.trim() : null;
  const departure = typeof input.departure === "string" && input.departure ? input.departure : null;
  const travelers =
    input.travelers === undefined || input.travelers === null || input.travelers === ""
      ? null
      : Number(input.travelers);

  if (name.length < 1 || name.length > 120) {
    return NextResponse.json({ error: "Name must be between 1 and 120 characters." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 320) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (message.length < 1 || message.length > 5000) {
    return NextResponse.json({ error: "Message must be between 1 and 5000 characters." }, { status: 400 });
  }
  if (travelers !== null && (!Number.isInteger(travelers) || travelers < 1 || travelers > 100)) {
    return NextResponse.json({ error: "Travelers must be a whole number between 1 and 100." }, { status: 400 });
  }
  if (departure !== null && !isValidDate(departure)) {
    return NextResponse.json({ error: "Departure date is invalid." }, { status: 400 });
  }

  try {
    const supabase = getSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json({ error: "Inquiry service is not configured." }, { status: 503 });
    }

    const { error } = await supabase.from("inquiries").insert({
      name,
      email,
      message,
      phone,
      tour_title: tourTitle,
      departure,
      travelers,
    });
    if (error) {
      console.error("Could not save travel inquiry:", error.message);
      return NextResponse.json({ error: "Could not save your inquiry. Please try again later." }, { status: 500 });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (caught) {
    console.error(
      "Inquiry service error:",
      caught instanceof Error ? caught.message : "Unknown error",
    );
    return NextResponse.json({ error: "Inquiry service is unavailable." }, { status: 500 });
  }
}
