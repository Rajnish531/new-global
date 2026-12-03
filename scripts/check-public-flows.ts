/**
 * Checks the public website flows end to end: the enquiry form and the
 * consultation booking calendar.
 *
 * It uses the live database and the live API, so it confirms the public site
 * really writes into the tables the dashboard reads.
 *
 * Run with: bun run scripts/check-public-flows.ts
 */
import { eq } from "drizzle-orm";
import { db, pool } from "@/lib/db";
import { bookings, enquiries } from "@/lib/db/schema";

const BASE = process.env.CHECK_BASE_URL ?? "http://localhost:4000";

let passed = 0;
let failed = 0;

function report(name: string, ok: boolean, detail?: string) {
  if (ok) {
    passed += 1;
    console.log(`✔ ${name}`);
  } else {
    failed += 1;
    console.log(`✘ ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

async function main() {
  /* ------------------------------------------------------ enquiry form */

  const marker = `check-${Date.now()}`;
  const enquiryResponse = await fetch(`${BASE}/api/enquiries`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      fullName: "Check Person",
      email: "check@example.com",
      service: "ERP Development",
      description: `Automated check ${marker}`,
    }),
  });
  const enquiryBody = await enquiryResponse.json();

  report(
    "The public enquiry form accepts a valid submission",
    enquiryResponse.status === 200 && enquiryBody?.ok === true,
    `status ${enquiryResponse.status} ${enquiryBody?.message ?? ""}`,
  );

  const [storedEnquiry] = await db
    .select({ id: enquiries.id })
    .from(enquiries)
    .where(eq(enquiries.description, `Automated check ${marker}`))
    .limit(1);

  report(
    "The enquiry is really written to the database",
    Boolean(storedEnquiry),
  );

  if (storedEnquiry) {
    await db.delete(enquiries).where(eq(enquiries.id, storedEnquiry.id));
  }

  const badEnquiry = await fetch(`${BASE}/api/enquiries`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ fullName: "No Email" }),
  });
  report(
    "The enquiry form refuses an incomplete submission",
    badEnquiry.status === 400,
    `status ${badEnquiry.status}`,
  );

  /* --------------------------------------------------- booking calendar */

  const availability = await fetch(`${BASE}/api/consultations/availability`);
  const availabilityBody = await availability.json();

  report(
    "The booking calendar returns live availability",
    availability.status === 200 && Array.isArray(availabilityBody?.days),
    `status ${availability.status}`,
  );

  const slots: { date: string; time: string }[] = (
    availabilityBody?.days ?? []
  ).flatMap(
    (day: { date: string; slots?: { time: string }[] }) =>
      (day.slots ?? []).map((slot) => ({ date: day.date, time: slot.time })),
  );

  if (!slots.length) {
    report("A consultation can be booked", false, "no slots were offered");
    report("A slot cannot be booked twice", false, "no slots were offered");
    report("A booking appears in the database", false, "no slots were offered");
  } else {
    const slot = slots[0];

    const bookingResponse = await fetch(`${BASE}/api/consultations`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        fullName: "Check Person",
        email: "check@example.com",
        service: "ERP Development",
        preferredDate: slot.date,
        preferredTime: slot.time,
      }),
    });
    const bookingBody = await bookingResponse.json();

    report(
      "A consultation can be booked",
      bookingResponse.status === 200 && bookingBody?.ok === true,
      `status ${bookingResponse.status} ${bookingBody?.message ?? ""}`,
    );

    const slotStart = new Date(
      `${slot.date}T${slot.time}:00+05:30`,
    );

    const [storedBooking] = await db
      .select({ id: bookings.id })
      .from(bookings)
      .where(eq(bookings.slotStart, slotStart))
      .limit(1);

    report(
      "The booking is really written to the database",
      Boolean(storedBooking),
    );

    const doubleBooking = await fetch(`${BASE}/api/consultations`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        fullName: "Second Person",
        email: "second@example.com",
        service: "ERP Development",
        preferredDate: slot.date,
        preferredTime: slot.time,
      }),
    });

    report(
      "A slot cannot be booked twice",
      doubleBooking.status >= 400,
      `status ${doubleBooking.status}`,
    );

    if (storedBooking) {
      await db.delete(bookings).where(eq(bookings.id, storedBooking.id));
    }
  }

  console.log(`\n${passed} passed, ${failed} failed`);

  await pool.end();
  process.exit(failed ? 1 : 0);
}

main().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
