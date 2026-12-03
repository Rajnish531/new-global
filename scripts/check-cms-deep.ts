/**
 * Deep check of the CMS behaviour that the surface-level checks do not cover:
 * the page builder, the lead pipeline, consultation handling, testimonials,
 * redirects, the media library, role based access control, and a real backup
 * and restore.
 *
 * Everything it creates is removed again before it finishes, and every record
 * it touches is a record it created itself.
 *
 * Run with: bun run scripts/check-cms-deep.ts
 */
import { and, desc, eq, inArray } from "drizzle-orm";
import sharp from "sharp";
import { db, pool } from "@/lib/db";
import {
  adminUsers,
  bookings,
  cmsTestimonials,
  enquiries,
  enquiryNotes,
  mediaLibrary,
  mediaUsage,
  pages,
  pageRevisions,
  pageSections,
  redirects,
} from "@/lib/db/schema";
import { createSession, ADMIN_COOKIE_NAME } from "@/lib/admin/session";

const BASE = process.env.CHECK_BASE_URL ?? "http://localhost:4000";

let passed = 0;
let failed = 0;
const failures: string[] = [];

function report(name: string, ok: boolean, detail?: string) {
  if (ok) {
    passed += 1;
    console.log(`✔ ${name}`);
  } else {
    failed += 1;
    failures.push(name);
    console.log(`✘ ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

const stamp = Date.now();

async function main() {
  const [superUser] = await db
    .select({
      id: adminUsers.id,
      email: adminUsers.email,
    })
    .from(adminUsers)
    .where(eq(adminUsers.status, "active"))
    .limit(1);

  if (!superUser) {
    console.log("✘ No active admin account exists.");
    await pool.end();
    process.exit(1);
  }

  const { token } = await createSession(superUser.id, "127.0.0.1", "cms-deep-check");
  const cookie = `${ADMIN_COOKIE_NAME}=${token}`;

  async function call(
    path: string,
    init: RequestInit & { json?: unknown; cookie?: string | null } = {},
  ) {
    const { json, cookie: cookieOverride, ...rest } = init;
    const response = await fetch(`${BASE}${path}`, {
      ...rest,
      headers: {
        ...(json !== undefined ? { "content-type": "application/json" } : {}),
        ...(cookieOverride === null ? {} : { cookie: cookieOverride ?? cookie }),
        ...(rest.headers ?? {}),
      },
      ...(json !== undefined ? { body: JSON.stringify(json) } : {}),
      redirect: "manual",
    });

    const contentType = response.headers.get("content-type") ?? "";
    const payload = contentType.includes("application/json")
      ? await response.json()
      : null;

    return { status: response.status, payload };
  }

  /* ================================================================== *
   * 1. The visual page builder
   * ================================================================== */

  const builderSlug = `deep-check-page-${stamp}`;

  const pageCreated = await call("/api/admin/pages", {
    method: "POST",
    json: { title: "Deep check page", slug: builderSlug },
  });
  const pageId = pageCreated.payload?.page?.id;

  report(
    "A page can be created for the builder",
    pageCreated.status === 200 && Boolean(pageId),
    `status ${pageCreated.status}`,
  );

  const sectionCreated = await call(`/api/admin/pages/${pageId}/sections`, {
    method: "POST",
    json: {
      blockType: "richText",
      title: "Deep check block",
      content: {
        heading: "Hello from the check",
        body: "This is the body of the check block.",
      },
      settings: { layout: "centered", background: "cloud" },
    },
  });
  const sectionId = sectionCreated.payload?.section?.id;

  report(
    "A block can be added to a page",
    sectionCreated.status === 200 && Boolean(sectionId),
    `status ${sectionCreated.status} ${sectionCreated.payload?.message ?? ""}`,
  );

  const badBlock = await call(`/api/admin/pages/${pageId}/sections`, {
    method: "POST",
    json: { blockType: "rawHtmlScript" },
  });
  report(
    "An unknown block type is refused",
    badBlock.status === 400,
    `status ${badBlock.status}`,
  );

  const sectionUpdated = await call(`/api/admin/pages/${pageId}/sections`, {
    method: "PATCH",
    json: {
      sectionId,
      title: "Deep check block renamed",
      content: { heading: "Updated heading", body: "Updated body." },
      settings: { layout: "split", background: "white" },
    },
  });
  report(
    "A block can be edited",
    sectionUpdated.status === 200 &&
      sectionUpdated.payload?.section?.title === "Deep check block renamed" &&
      sectionUpdated.payload?.section?.settings?.layout === "split",
    `status ${sectionUpdated.status}`,
  );

  const hidden = await call(`/api/admin/pages/${pageId}/sections`, {
    method: "PATCH",
    json: { sectionId, isVisible: false },
  });
  report(
    "A block can be hidden",
    hidden.status === 200 && hidden.payload?.section?.isVisible === false,
    `status ${hidden.status}`,
  );

  const shown = await call(`/api/admin/pages/${pageId}/sections`, {
    method: "PATCH",
    json: { sectionId, isVisible: true },
  });
  report(
    "A block can be shown again",
    shown.status === 200 && shown.payload?.section?.isVisible === true,
    `status ${shown.status}`,
  );

  // Add a second block so the order can be reversed.
  const secondBlock = await call(`/api/admin/pages/${pageId}/sections`, {
    method: "POST",
    json: { blockType: "ctaBanner", title: "Second block" },
  });
  const secondId = secondBlock.payload?.section?.id;

  const reordered = await call(`/api/admin/pages/${pageId}/sections`, {
    method: "PATCH",
    json: { order: [secondId, sectionId] },
  });
  const sectionsAfterOrder = await call(`/api/admin/pages/${pageId}/sections`);

  const orderedIds = (sectionsAfterOrder.payload?.sections ?? []).map(
    (row: { id: number }) => row.id,
  );

  report(
    "Blocks can be reordered",
    reordered.status === 200 &&
      orderedIds.length === 2 &&
      orderedIds[0] === secondId &&
      orderedIds[1] === sectionId,
    `status ${reordered.status} order ${orderedIds.join(",")}`,
  );

  const sectionRemoved = await call(`/api/admin/pages/${pageId}/sections`, {
    method: "DELETE",
    json: { sectionId: secondId },
  });
  report(
    "A block can be removed",
    sectionRemoved.status === 200 && sectionRemoved.payload?.ok === true,
    `status ${sectionRemoved.status}`,
  );

  /* -------------------------------------------------- publishing */

  const published = await call(`/api/admin/pages/${pageId}/publish`, {
    method: "POST",
    json: { status: "published" },
  });
  report(
    "A page can be published",
    published.status === 200 && published.payload?.page?.status === "published",
    `status ${published.status}`,
  );

  const badStatus = await call(`/api/admin/pages/${pageId}/publish`, {
    method: "POST",
    json: { status: "somewhere-else" },
  });
  report(
    "An unknown publishing status is refused",
    badStatus.status === 400,
    `status ${badStatus.status}`,
  );

  const pastSchedule = await call(`/api/admin/pages/${pageId}/publish`, {
    method: "POST",
    json: { status: "scheduled", scheduledAt: "2020-01-01T00:00:00.000Z" },
  });
  report(
    "Scheduling in the past is refused",
    pastSchedule.status === 400,
    `status ${pastSchedule.status}`,
  );

  const futureSchedule = await call(`/api/admin/pages/${pageId}/publish`, {
    method: "POST",
    json: {
      status: "scheduled",
      scheduledAt: new Date(Date.now() + 86_400_000).toISOString(),
    },
  });
  report(
    "A page can be scheduled for the future",
    futureSchedule.status === 200 &&
      futureSchedule.payload?.page?.status === "scheduled",
    `status ${futureSchedule.status}`,
  );

  // Change a block, then restore the saved version.
  await call(`/api/admin/pages/${pageId}/sections`, {
    method: "PATCH",
    json: { sectionId, title: "Changed after the snapshot" },
  });

  const [revision] = await db
    .select({ id: pageRevisions.id, version: pageRevisions.version })
    .from(pageRevisions)
    .where(eq(pageRevisions.pageId, pageId))
    .orderBy(desc(pageRevisions.version))
    .limit(1);

  if (revision) {
    const restored = await call(`/api/admin/pages/${pageId}/publish`, {
      method: "PUT",
      json: { revisionId: revision.id },
    });

    const sectionAfterRestore = await db
      .select({ title: pageSections.title })
      .from(pageSections)
      .where(eq(pageSections.id, sectionId))
      .limit(1);

    report(
      "An earlier version of a page can be restored",
      restored.status === 200 &&
        sectionAfterRestore[0]?.title !== "Changed after the snapshot",
      `status ${restored.status} title ${sectionAfterRestore[0]?.title ?? ""}`,
    );
  } else {
    report("An earlier version of a page can be restored", false, "no revision saved");
  }

  /* ================================================================== *
   * 2. The lead pipeline
   * ================================================================== */

  const [lead] = await db
    .insert(enquiries)
    .values({
      fullName: "Deep Check Lead",
      email: `deep-check-${stamp}@example.com`,
      service: "ERP Development",
      description: `Deep check enquiry ${stamp}`,
      status: "new",
    })
    .returning();

  report("A lead can be created", Boolean(lead));

  const leadDetail = await call(`/api/admin/leads/${lead.id}`);
  report(
    "A lead can be opened with its notes",
    leadDetail.status === 200 &&
      leadDetail.payload?.lead?.id === lead.id &&
      Array.isArray(leadDetail.payload?.notes),
    `status ${leadDetail.status}`,
  );

  const statusChanged = await call(`/api/admin/leads/${lead.id}`, {
    method: "PATCH",
    json: { status: "contacted" },
  });
  report(
    "A lead can be moved along the pipeline",
    statusChanged.status === 200 &&
      statusChanged.payload?.lead?.status === "contacted",
    `status ${statusChanged.status}`,
  );

  const badStatusLead = await call(`/api/admin/leads/${lead.id}`, {
    method: "PATCH",
    json: { status: "not-a-stage" },
  });
  report(
    "An unknown lead status is refused",
    badStatusLead.status === 400,
    `status ${badStatusLead.status}`,
  );

  const leadAssigned = await call(`/api/admin/leads/${lead.id}`, {
    method: "PATCH",
    json: { assignedTo: superUser.id, followUpAt: "2027-01-15T10:00:00.000Z" },
  });
  report(
    "A lead can be assigned to a team member with a follow-up date",
    leadAssigned.status === 200 &&
      leadAssigned.payload?.lead?.assignedTo === superUser.id &&
      Boolean(leadAssigned.payload?.lead?.followUpAt),
    `status ${leadAssigned.status}`,
  );

  const badOwner = await call(`/api/admin/leads/${lead.id}`, {
    method: "PATCH",
    json: { assignedTo: 999999 },
  });
  report(
    "Assigning a lead to a person who does not exist is refused",
    badOwner.status === 404,
    `status ${badOwner.status}`,
  );

  const noteAdded = await call(`/api/admin/leads/${lead.id}`, {
    method: "POST",
    json: { note: "Deep check note" },
  });
  const noteId = noteAdded.payload?.note?.id;

  report(
    "An internal note can be added to a lead",
    noteAdded.status === 200 && Boolean(noteId),
    `status ${noteAdded.status}`,
  );

  const emptyNote = await call(`/api/admin/leads/${lead.id}`, {
    method: "POST",
    json: { note: "   " },
  });
  report(
    "An empty note is refused",
    emptyNote.status === 400,
    `status ${emptyNote.status}`,
  );

  const notesAfterAdd = await call(`/api/admin/leads/${lead.id}`);
  report(
    "The note is saved against the lead",
    (notesAfterAdd.payload?.notes ?? []).length === 1,
    `notes ${(notesAfterAdd.payload?.notes ?? []).length}`,
  );

  const noteDeleted = await call(
    `/api/admin/leads/${lead.id}?noteId=${noteId}`,
    { method: "DELETE" },
  );
  report(
    "An internal note can be removed",
    noteDeleted.status === 200 && noteDeleted.payload?.ok === true,
    `status ${noteDeleted.status}`,
  );

  /* ================================================================== *
   * 3. Consultations
   * ================================================================== */

  const availability = await fetch(`${BASE}/api/consultations/availability`);
  const availabilityBody = await availability.json();

  const slots: { date: string; time: string; start: string }[] = (
    availabilityBody?.days ?? []
  ).flatMap((day: { date: string; slots?: { time: string; start: string }[] }) =>
    (day.slots ?? []).map((slot) => ({
      date: day.date,
      time: slot.time,
      start: slot.start,
    })),
  );

  if (slots.length < 3) {
    report("A consultation can be confirmed", false, "not enough free slots");
    report("A consultation cannot be moved onto a taken slot", false, "not enough free slots");
    report("A consultation can be rescheduled to a free slot", false, "not enough free slots");
    report("An unknown booking status is refused", false, "not enough free slots");
    report("A consultation can be cancelled", false, "not enough free slots");
    report("A consultation can be assigned to a team member", false, "not enough free slots");
  } else {
    const [firstSlot, secondSlot, thirdSlot] = slots;

    const [bookingA] = await db
      .insert(bookings)
      .values({
        fullName: "Deep Check Booking A",
        email: `deep-check-a-${stamp}@example.com`,
        service: "ERP Development",
        slotStart: new Date(firstSlot.start),
        status: "requested",
      })
      .returning();

    const [bookingB] = await db
      .insert(bookings)
      .values({
        fullName: "Deep Check Booking B",
        email: `deep-check-b-${stamp}@example.com`,
        service: "ERP Development",
        slotStart: new Date(secondSlot.start),
        status: "confirmed",
      })
      .returning();

    const confirmed = await call(`/api/admin/bookings/${bookingA.id}`, {
      method: "PATCH",
      json: { status: "confirmed" },
    });
    report(
      "A consultation can be confirmed",
      confirmed.status === 200 &&
        confirmed.payload?.booking?.status === "confirmed",
      `status ${confirmed.status}`,
    );

    const badBookingStatus = await call(`/api/admin/bookings/${bookingA.id}`, {
      method: "PATCH",
      json: { status: "invented" },
    });
    report(
      "An unknown booking status is refused",
      badBookingStatus.status === 400,
      `status ${badBookingStatus.status}`,
    );

    const takenSlot = await call(`/api/admin/bookings/${bookingA.id}`, {
      method: "PATCH",
      json: { date: secondSlot.date, time: secondSlot.time },
    });
    report(
      "A consultation cannot be moved onto a taken slot",
      takenSlot.status === 409,
      `status ${takenSlot.status}`,
    );

    const movedToFree = await call(`/api/admin/bookings/${bookingA.id}`, {
      method: "PATCH",
      json: { date: thirdSlot.date, time: thirdSlot.time },
    });
    report(
      "A consultation can be rescheduled to a free slot",
      movedToFree.status === 200 &&
        movedToFree.payload?.booking?.status === "rescheduled",
      `status ${movedToFree.status}`,
    );

    const clash = await call(`/api/admin/bookings/${bookingA.id}`, {
      method: "PATCH",
      json: { slotStart: new Date(secondSlot.start).toISOString() },
    });
    report(
      "A consultation cannot be moved onto a slot held by another booking",
      clash.status === 409,
      `status ${clash.status}`,
    );

    const bookingAssigned = await call(`/api/admin/bookings/${bookingA.id}`, {
      method: "PATCH",
      json: { assignedTo: superUser.id, notes: "Deep check notes" },
    });
    report(
      "A consultation can be assigned to a team member",
      bookingAssigned.status === 200 &&
        bookingAssigned.payload?.booking?.assignedTo === superUser.id,
      `status ${bookingAssigned.status}`,
    );

    const cancelled = await call(`/api/admin/bookings/${bookingA.id}`, {
      method: "PATCH",
      json: { status: "cancelled" },
    });
    report(
      "A consultation can be cancelled",
      cancelled.status === 200 &&
        cancelled.payload?.booking?.status === "cancelled",
      `status ${cancelled.status}`,
    );
  }

  /* ================================================================== *
   * 4. Testimonials
   * ================================================================== */

  const testimonialCreated = await call("/api/admin/testimonials", {
    method: "POST",
    json: {
      quote: "Deep check testimonial quote.",
      name: "Deep Check Person",
      role: "Head of IT",
      company: "Check Company",
      service: "ERP Development",
    },
  });
  const testimonialId = testimonialCreated.payload?.testimonial?.id;

  report(
    "A testimonial can be created",
    testimonialCreated.status === 200 && Boolean(testimonialId),
    `status ${testimonialCreated.status} ${testimonialCreated.payload?.message ?? ""}`,
  );

  if (testimonialId) {
    const publishedTooEarly = await call(
      `/api/admin/testimonials/${testimonialId}`,
      { method: "PATCH", json: { status: "published" } },
    );
    report(
      "A testimonial cannot be published before it is approved",
      publishedTooEarly.status === 400,
      `status ${publishedTooEarly.status}`,
    );

    const approved = await call(`/api/admin/testimonials/${testimonialId}`, {
      method: "PATCH",
      json: { approved: true, status: "published" },
    });
    report(
      "An approved testimonial can be published",
      approved.status === 200 &&
        approved.payload?.testimonial?.status === "published" &&
        approved.payload?.testimonial?.approved === true,
      `status ${approved.status}`,
    );

    const approvalRemoved = await call(
      `/api/admin/testimonials/${testimonialId}`,
      { method: "PATCH", json: { approved: false } },
    );
    report(
      "Withdrawing approval takes the testimonial off the public site",
      approvalRemoved.status === 200 &&
        approvalRemoved.payload?.testimonial?.approved === false &&
        approvalRemoved.payload?.testimonial?.status === "draft",
      `status ${approvalRemoved.status}`,
    );
  }

  /* ================================================================== *
   * 5. Redirects
   * ================================================================== */

  const fromPath = `/deep-check-old-${stamp}`;
  const toPath = `/deep-check-new-${stamp}`;

  const redirectCreated = await call("/api/admin/seo/redirects", {
    method: "POST",
    json: { fromPath, toPath },
  });
  const redirectId = redirectCreated.payload?.redirect?.id;

  report(
    "A redirect can be created",
    redirectCreated.status === 200 && Boolean(redirectId),
    `status ${redirectCreated.status}`,
  );

  const duplicateRedirect = await call("/api/admin/seo/redirects", {
    method: "POST",
    json: { fromPath, toPath: "/somewhere-else" },
  });
  report(
    "A duplicate redirect is refused",
    duplicateRedirect.status === 409,
    `status ${duplicateRedirect.status}`,
  );

  const samePathRedirect = await call("/api/admin/seo/redirects", {
    method: "POST",
    json: { fromPath: `/deep-check-same-${stamp}`, toPath: `/deep-check-same-${stamp}` },
  });
  report(
    "A redirect that points at itself is refused",
    samePathRedirect.status === 400,
    `status ${samePathRedirect.status}`,
  );

  const relativeFrom = await call("/api/admin/seo/redirects", {
    method: "POST",
    json: { fromPath: "deep-check-no-slash", toPath: "/somewhere" },
  });
  report(
    "A redirect from an address without a slash is refused",
    relativeFrom.status === 400,
    `status ${relativeFrom.status}`,
  );

  if (redirectId) {
    const redirectUpdated = await call("/api/admin/seo/redirects", {
      method: "PATCH",
      json: { id: redirectId, statusCode: 302, isActive: false },
    });
    report(
      "A redirect can be changed to a temporary, switched-off rule",
      redirectUpdated.status === 200 &&
        redirectUpdated.payload?.redirect?.statusCode === 302 &&
        redirectUpdated.payload?.redirect?.isActive === false,
      `status ${redirectUpdated.status}`,
    );

    const redirectDeleted = await call(
      `/api/admin/seo/redirects?id=${redirectId}`,
      { method: "DELETE" },
    );
    report(
      "A redirect can be removed",
      redirectDeleted.status === 200 && redirectDeleted.payload?.ok === true,
      `status ${redirectDeleted.status}`,
    );
  }

  /* ================================================================== *
   * 6. The media library
   * ================================================================== */

  const pngBuffer = await sharp({
    create: {
      width: 64,
      height: 64,
      channels: 3,
      background: { r: 12, g: 94, b: 148 },
    },
  })
    .png()
    .toBuffer();

  const form = new FormData();
  form.append(
    "files",
    new File([pngBuffer], `deep-check-${stamp}.png`, { type: "image/png" }),
  );
  form.append("folder", "checks");
  form.append("altText", "Deep check image");

  const mediaUploaded = await fetch(`${BASE}/api/admin/media`, {
    method: "POST",
    headers: { cookie },
    body: form,
  });
  const mediaBody = await mediaUploaded.json();
  const mediaId = mediaBody?.media?.[0]?.id;

  report(
    "An image can be uploaded to the media library",
    mediaUploaded.status === 200 && Boolean(mediaId),
    `status ${mediaUploaded.status} ${mediaBody?.message ?? ""}`,
  );

  const badUpload = await fetch(`${BASE}/api/admin/media`, {
    method: "POST",
    headers: { cookie },
    body: (() => {
      const bad = new FormData();
      bad.append(
        "files",
        new File([Buffer.from("#!/bin/sh\necho hi")], "payload.sh", {
          type: "application/x-sh",
        }),
      );
      return bad;
    })(),
  });
  report(
    "A file that is not an image is refused",
    badUpload.status === 415,
    `status ${badUpload.status}`,
  );

  if (mediaId) {
    // The upload is converted to WebP, so the stored file keeps that
    // extension when it is renamed.
    const mediaRenamed = await call(`/api/admin/media/${mediaId}`, {
      method: "PATCH",
      json: { fileName: `renamed-${stamp}`, altText: "Renamed by the check" },
    });
    report(
      "An uploaded file can be renamed",
      mediaRenamed.status === 200 &&
        mediaRenamed.payload?.media?.fileName === `renamed-${stamp}.webp` &&
        mediaRenamed.payload?.media?.url?.includes(`renamed-${stamp}.webp`),
      `status ${mediaRenamed.status} ${mediaRenamed.payload?.media?.fileName ?? ""}`,
    );

    const mediaMoved = await call(`/api/admin/media/${mediaId}`, {
      method: "PATCH",
      json: { folder: "checks-moved" },
    });
    report(
      "An uploaded file can be moved to another folder",
      mediaMoved.status === 200 &&
        mediaMoved.payload?.media?.folder === "checks-moved" &&
        mediaMoved.payload?.media?.storageKey?.includes("checks-moved"),
      `status ${mediaMoved.status} ${mediaMoved.payload?.media?.storageKey ?? ""}`,
    );

    const movedUrl = mediaMoved.payload?.media?.url;
    if (movedUrl) {
      const served = await fetch(`${BASE}${movedUrl}`);
      report(
        "The moved file is still served by the site",
        served.status === 200,
        `status ${served.status} ${movedUrl}`,
      );
    }

    // Put the file to work on a page, then confirm it cannot be deleted.
    const [usage] = await db
      .insert(mediaUsage)
      .values({
        mediaId,
        entityType: "page",
        entityId: pageId,
        field: "image",
      })
      .returning();

    const inUseDelete = await call(`/api/admin/media/${mediaId}`, {
      method: "DELETE",
    });
    report(
      "A file that is still in use cannot be deleted",
      inUseDelete.status === 409,
      `status ${inUseDelete.status}`,
    );

    if (usage) {
      await db.delete(mediaUsage).where(eq(mediaUsage.id, usage.id));
    }

    const mediaDeleted = await call(`/api/admin/media/${mediaId}`, {
      method: "DELETE",
    });
    report(
      "A file that is not in use can be deleted",
      mediaDeleted.status === 200 && mediaDeleted.payload?.ok === true,
      `status ${mediaDeleted.status}`,
    );
  }

  /* ================================================================== *
   * 7. Role based access control
   * ================================================================== */

  const roleCreated = await call("/api/admin/roles", {
    method: "POST",
    json: {
      name: `Deep Check Role ${stamp}`,
      permissions: ["dashboard.view", "leads.view"],
    },
  });
  const roleId = roleCreated.payload?.role?.id;

  report(
    "A role can be created with a small set of permissions",
    roleCreated.status === 200 && Boolean(roleId),
    `status ${roleCreated.status}`,
  );

  let limitedUserId: number | null = null;

  if (roleId) {
    const limitedUser = await call("/api/admin/users", {
      method: "POST",
      json: {
        name: "Deep Check Limited User",
        email: `deep-check-limited-${stamp}@example.com`,
        password: "Deep-Check-9Pass!word",
        roleId,
      },
    });
    limitedUserId = limitedUser.payload?.user?.id ?? null;

    report(
      "A team member can be added with that role",
      limitedUser.status === 200 && Boolean(limitedUserId),
      `status ${limitedUser.status} ${limitedUser.payload?.message ?? ""}`,
    );

    const weakPassword = await call("/api/admin/users", {
      method: "POST",
      json: {
        name: "Weak Password User",
        email: `deep-check-weak-${stamp}@example.com`,
        password: "password",
        roleId,
      },
    });
    report(
      "A weak password is refused when adding a team member",
      weakPassword.status === 400,
      `status ${weakPassword.status}`,
    );

    if (limitedUserId) {
      const limitedSession = await createSession(
        limitedUserId,
        "127.0.0.1",
        "cms-deep-check-limited",
      );
      const limitedCookie = `${ADMIN_COOKIE_NAME}=${limitedSession.token}`;

      const allowed = await call("/api/admin/leads", { cookie: limitedCookie });
      report(
        "A limited role can reach the screens it is allowed to see",
        allowed.status === 200,
        `status ${allowed.status}`,
      );

      const deniedRead = await call("/api/admin/users", { cookie: limitedCookie });
      report(
        "A limited role cannot read the users screen",
        deniedRead.status === 403,
        `status ${deniedRead.status}`,
      );

      const deniedWrite = await call("/api/admin/pages", {
        method: "POST",
        cookie: limitedCookie,
        json: { title: "Should not be allowed", slug: `denied-${stamp}` },
      });
      report(
        "A limited role cannot create a page",
        deniedWrite.status === 403,
        `status ${deniedWrite.status}`,
      );

      const deniedBackups = await call("/api/admin/backups", {
        cookie: limitedCookie,
      });
      report(
        "A limited role cannot reach the backups screen",
        deniedBackups.status === 403,
        `status ${deniedBackups.status}`,
      );

      const deniedRoles = await call("/api/admin/roles", {
        cookie: limitedCookie,
      });
      report(
        "A limited role cannot change roles",
        deniedRoles.status === 403,
        `status ${deniedRoles.status}`,
      );
    }
  }

  /* ================================================================== *
   * 8. Security: content is sanitised, unsafe links are refused
   * ================================================================== */

  const xssSection = await call(`/api/admin/pages/${pageId}/sections`, {
    method: "POST",
    json: {
      blockType: "richText",
      title: "Sanitised block",
      content: {
        body: "<script>window.alert('xss')</script><img src=x onerror=alert(1)>",
        linkHref: "javascript:alert('xss')",
      },
      settings: { layout: "<script>alert(1)</script>", background: "neon" },
    },
  });

  const xssBody = xssSection.payload?.section?.content?.body ?? "";
  const xssSettings = xssSection.payload?.section?.settings ?? {};

  report(
    "A script tag in block content is not stored as executable markup",
    !xssBody.includes("<script") && !xssBody.includes("<"),
    `body ${xssBody.slice(0, 60)}`,
  );

  report(
    "A javascript: link is not stored",
    !JSON.stringify(xssSection.payload?.section?.content ?? {}).includes(
      "javascript:",
    ),
    `content ${JSON.stringify(xssSection.payload?.section?.content ?? {}).slice(0, 80)}`,
  );

  report(
    "An unknown layout or background is not stored",
    xssSettings.background === undefined ||
      ["white", "cloud", "ink", "navy", "brand"].includes(xssSettings.background),
    `background ${String(xssSettings.background)}`,
  );

  if (xssSection.payload?.section?.id) {
    await call(`/api/admin/pages/${pageId}/sections`, {
      method: "DELETE",
      json: { sectionId: xssSection.payload.section.id },
    });
  }

  /* ================================================================== *
   * 9. Backup and restore
   * ================================================================== */

  // A page that exists before the backup and must survive the restore.
  const [survivorPage] = await db
    .insert(pages)
    .values({
      slug: `deep-check-survivor-${stamp}`,
      title: "Survivor page",
      pageType: "custom",
      status: "draft",
      createdBy: superUser.id,
    })
    .returning();

  const backupCreated = await call("/api/admin/backups", {
    method: "POST",
    json: { note: "Deep check backup" },
  });
  const backupId = backupCreated.payload?.backup?.id;

  report(
    "A backup can be created",
    backupCreated.status === 200 && Boolean(backupId),
    `status ${backupCreated.status}`,
  );

  if (backupId) {
    // Change a record after the backup was taken.
    await db
      .update(pages)
      .set({ title: "Changed after the backup" })
      .where(eq(pages.id, pageId));

    const restore = await call(`/api/admin/backups/${backupId}/restore`, {
      method: "POST",
      json: { confirmation: "RESTORE" },
    });

    report(
      "A backup can be restored",
      restore.status === 200 &&
        Array.isArray(restore.payload?.restored) &&
        restore.payload.restored.includes("pages"),
      `status ${restore.status} ${restore.payload?.message ?? ""}`,
    );

    const [pageAfterRestore] = await db
      .select({ title: pages.title })
      .from(pages)
      .where(eq(pages.id, pageId))
      .limit(1);

    report(
      "Restoring brings back the value that was saved",
      pageAfterRestore?.title === "Deep check page",
      `title ${pageAfterRestore?.title ?? "missing"}`,
    );

    const [survivorAfterRestore] = await db
      .select({ title: pages.title })
      .from(pages)
      .where(eq(pages.id, survivorPage.id))
      .limit(1);

    report(
      "Records that were saved in the backup survive the restore",
      survivorAfterRestore?.title === "Survivor page",
      `title ${survivorAfterRestore?.title ?? "missing"}`,
    );

    const [sectionsAfterRestore] = await db
      .select({ id: pageSections.id })
      .from(pageSections)
      .where(eq(pageSections.pageId, pageId))
      .limit(1);

    report(
      "The blocks of the page come back with the restore",
      Boolean(sectionsAfterRestore),
    );

    const backupDownload = await fetch(`${BASE}/api/admin/backups/${backupId}/download`, {
      headers: { cookie },
    });
    const downloadBody = await backupDownload.text();
    report(
      "A backup can be downloaded as a file",
      backupDownload.status === 200 && downloadBody.includes('"tables"'),
      `status ${backupDownload.status}`,
    );

    const backupDeleted = await call(`/api/admin/backups?id=${backupId}`, {
      method: "DELETE",
    });
    report(
      "A backup can be removed",
      backupDeleted.status === 200 && backupDeleted.payload?.ok === true,
      `status ${backupDeleted.status}`,
    );
  }

  /* ================================================================== *
   * Cleanup
   * ================================================================== */

  await db.delete(pageSections).where(eq(pageSections.pageId, pageId));
  await db.delete(pages).where(eq(pages.id, pageId));
  await db.delete(pages).where(eq(pages.id, survivorPage.id));
  await db.delete(enquiryNotes).where(eq(enquiryNotes.enquiryId, lead.id));
  await db.delete(enquiries).where(eq(enquiries.id, lead.id));
  await db
    .delete(bookings)
    .where(
      inArray(
        bookings.email,
        [
          `deep-check-a-${stamp}@example.com`,
          `deep-check-b-${stamp}@example.com`,
        ],
      ),
    );
  await db.delete(cmsTestimonials).where(eq(cmsTestimonials.id, testimonialId));
  await db.delete(mediaLibrary).where(eq(mediaLibrary.id, mediaId));
  await db.delete(mediaUsage).where(eq(mediaUsage.mediaId, mediaId));

  if (limitedUserId) {
    await call(`/api/admin/users?id=${limitedUserId}`, { method: "DELETE" });
    await db.delete(adminUsers).where(eq(adminUsers.id, limitedUserId));
  }

  if (roleId) {
    await call(`/api/admin/roles?id=${roleId}`, { method: "DELETE" });
  }

  await db
    .delete(redirects)
    .where(inArray(redirects.fromPath, [fromPath, `/deep-check-same-${stamp}`]));

  console.log(`\n${passed} passed, ${failed} failed`);

  if (failures.length) {
    console.log(`\nFailed checks:\n${failures.map((f) => `  - ${f}`).join("\n")}`);
  }

  await pool.end();
  process.exit(failed ? 1 : 0);
}

main().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
