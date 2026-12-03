"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
} from "@/components/admin/ui";
import { adminFetch, formatDateTime } from "@/components/admin/api";
import { BOOKING_STATUSES, BOOKING_STATUS_LABELS } from "@/lib/admin/booking-status";

type Booking = {
  id: number;
  fullName: string;
  email: string;
  company: string | null;
  phone: string | null;
  service: string;
  slotStart: string;
  timezone: string;
  durationMinutes: number;
  notes: string | null;
  status: string;
  assignedTo: number | null;
  createdAt: string;
};

type Staff = { id: number; name: string };

type AvailabilityDay = {
  date: string;
  weekday: string;
  label: string;
  slots: { start: string; time: string; istLabel: string }[];
};

type BookingSettings = {
  workingDays: number[];
  startMinutes: number;
  endMinutes: number;
  durationMinutes: number;
  intervalMinutes: number;
  leadMinutes: number;
  horizonDays: number;
  blockedDates: string[];
};

const WEEKDAY_LABELS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function minutesToTime(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export function BookingsScreen() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [staff, setStaff] = useState<Staff[]>([]);
  const [availability, setAvailability] = useState<AvailabilityDay[]>([]);
  const [settings, setSettings] = useState<BookingSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [busy, setBusy] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsDraft, setSettingsDraft] = useState({
    workingDays: [] as number[],
    startTime: "09:30",
    endTime: "18:30",
    durationMinutes: 30,
    intervalMinutes: 30,
    leadMinutes: 180,
    horizonDays: 21,
    blockedDates: "",
  });

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const query = new URLSearchParams();
    if (filter !== "all") query.set("status", filter);

    const result = await adminFetch<{
      bookings: Booking[];
      counts: Record<string, number>;
      staff: Staff[];
      settings: BookingSettings;
      availability: AvailabilityDay[];
    }>(`/api/admin/bookings?${query.toString()}`);

    if (!result.ok) {
      setError(result.message ?? "We could not load the consultations.");
      setLoading(false);
      return;
    }

    setBookings(result.data?.bookings ?? []);
    setCounts(result.data?.counts ?? {});
    setStaff(result.data?.staff ?? []);
    setAvailability(result.data?.availability ?? []);

    const next = result.data?.settings ?? null;
    setSettings(next);
    if (next) {
      setSettingsDraft({
        workingDays: next.workingDays,
        startTime: minutesToTime(next.startMinutes),
        endTime: minutesToTime(next.endMinutes),
        durationMinutes: next.durationMinutes,
        intervalMinutes: next.intervalMinutes,
        leadMinutes: next.leadMinutes,
        horizonDays: next.horizonDays,
        blockedDates: next.blockedDates.join(", "),
      });
    }

    setLoading(false);
  }, [filter]);

  useEffect(() => {
    void load();
  }, [load]);

  const groupedByDay = useMemo(() => {
    const groups = new Map<string, Booking[]>();
    for (const booking of bookings) {
      const key = new Intl.DateTimeFormat("en-GB", {
        dateStyle: "full",
        timeZone: "Asia/Kolkata",
      }).format(new Date(booking.slotStart));
      const list = groups.get(key) ?? [];
      list.push(booking);
      groups.set(key, list);
    }
    return Array.from(groups.entries());
  }, [bookings]);

  async function patchBooking(id: number, payload: Record<string, unknown>) {
    setBusy(true);
    const result = await adminFetch(`/api/admin/bookings/${id}`, {
      method: "PATCH",
      json: payload,
    });
    setBusy(false);

    if (!result.ok) {
      setError(result.message ?? "That change could not be saved.");
      return;
    }

    setNotice("Saved.");
    void load();
  }

  async function saveSettings(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);

    const result = await adminFetch<{ settings: BookingSettings }>(
      "/api/admin/bookings",
      {
        method: "PUT",
        json: {
          workingDays: settingsDraft.workingDays,
          startTime: settingsDraft.startTime,
          endTime: settingsDraft.endTime,
          durationMinutes: Number(settingsDraft.durationMinutes),
          intervalMinutes: Number(settingsDraft.intervalMinutes),
          leadMinutes: Number(settingsDraft.leadMinutes),
          horizonDays: Number(settingsDraft.horizonDays),
          blockedDates: settingsDraft.blockedDates
            .split(",")
            .map((date) => date.trim())
            .filter(Boolean),
        },
      },
    );

    setBusy(false);

    if (!result.ok) {
      setError(result.message ?? "Those settings could not be saved.");
      return;
    }

    setNotice("The availability calendar has been updated.");
    setSettingsOpen(false);
    void load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Consultations"
        description="Discovery calls requested through the booking calendar, and the hours you offer them in."
        actions={
          <button
            type="button"
            onClick={() => setSettingsOpen((value) => !value)}
            className="inline-flex h-11 items-center rounded-full border border-brand-line bg-white px-4 text-[13px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
          >
            {settingsOpen ? "Close settings" : "Availability settings"}
          </button>
        }
      />

      {error ? (
        <AdminErrorState message={error} onRetry={() => void load()} />
      ) : null}
      {notice ? (
        <div className="flex items-start justify-between gap-4 rounded-2xl border border-brand-teal/30 bg-brand-teal/[0.06] px-4 py-3">
          <p className="text-[13px] text-ink">{notice}</p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-[12px] font-semibold text-brand-slate hover:text-ink"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {settingsOpen ? (
        <AdminCard
          title="Availability settings"
          description="All times are Indian Standard Time (UTC+5:30)."
        >
          <form onSubmit={saveSettings} className="space-y-5 p-5">
            <fieldset>
              <legend className="text-[12.5px] font-semibold text-ink">
                Working days
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {WEEKDAY_LABELS.map((label, index) => {
                  const active = settingsDraft.workingDays.includes(index);
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() =>
                        setSettingsDraft((current) => ({
                          ...current,
                          workingDays: active
                            ? current.workingDays.filter((day) => day !== index)
                            : [...current.workingDays, index],
                        }))
                      }
                      className={`inline-flex h-11 items-center rounded-full border px-4 text-[12.5px] font-semibold transition-colors ${
                        active
                          ? "border-brand-blue bg-brand-blue text-white"
                          : "border-brand-line bg-white text-ink hover:border-brand-blue/40"
                      }`}
                    >
                      {label.slice(0, 3)}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-start"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  First slot starts
                </label>
                <input
                  id="booking-start"
                  type="time"
                  value={settingsDraft.startTime}
                  onChange={(event) =>
                    setSettingsDraft((current) => ({
                      ...current,
                      startTime: event.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-end"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Last slot ends
                </label>
                <input
                  id="booking-end"
                  type="time"
                  value={settingsDraft.endTime}
                  onChange={(event) =>
                    setSettingsDraft((current) => ({
                      ...current,
                      endTime: event.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-duration"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Length of each call (minutes)
                </label>
                <input
                  id="booking-duration"
                  type="number"
                  min={5}
                  max={240}
                  value={settingsDraft.durationMinutes}
                  onChange={(event) =>
                    setSettingsDraft((current) => ({
                      ...current,
                      durationMinutes: Number(event.target.value),
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-interval"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Gap between slots (minutes)
                </label>
                <input
                  id="booking-interval"
                  type="number"
                  min={5}
                  max={240}
                  value={settingsDraft.intervalMinutes}
                  onChange={(event) =>
                    setSettingsDraft((current) => ({
                      ...current,
                      intervalMinutes: Number(event.target.value),
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-lead"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Minimum notice (minutes)
                </label>
                <input
                  id="booking-lead"
                  type="number"
                  min={0}
                  max={20160}
                  value={settingsDraft.leadMinutes}
                  onChange={(event) =>
                    setSettingsDraft((current) => ({
                      ...current,
                      leadMinutes: Number(event.target.value),
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="booking-horizon"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Days published ahead
                </label>
                <input
                  id="booking-horizon"
                  type="number"
                  min={1}
                  max={180}
                  value={settingsDraft.horizonDays}
                  onChange={(event) =>
                    setSettingsDraft((current) => ({
                      ...current,
                      horizonDays: Number(event.target.value),
                    }))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="booking-blocked"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Days you are not available
              </label>
              <input
                id="booking-blocked"
                value={settingsDraft.blockedDates}
                onChange={(event) =>
                  setSettingsDraft((current) => ({
                    ...current,
                    blockedDates: event.target.value,
                  }))
                }
                placeholder="2025-12-25, 2025-12-26"
                className={inputClass}
              />
              <p className="text-[11.5px] text-brand-slate">
                Separate the dates with commas, in the year-month-day form.
              </p>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 items-center rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {busy ? "Saving…" : "Save availability"}
            </button>
          </form>
        </AdminCard>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`inline-flex h-10 items-center rounded-full border px-4 text-[12.5px] font-semibold transition-colors ${
            filter === "all"
              ? "border-brand-blue bg-brand-blue text-white"
              : "border-brand-line bg-white text-ink hover:border-brand-blue/40"
          }`}
        >
          All
        </button>
        {BOOKING_STATUSES.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[12.5px] font-semibold transition-colors ${
              filter === value
                ? "border-brand-blue bg-brand-blue text-white"
                : "border-brand-line bg-white text-ink hover:border-brand-blue/40"
            }`}
          >
            {BOOKING_STATUS_LABELS[value]}
            {counts[value] ? (
              <span className="text-[11px] opacity-70">{counts[value]}</span>
            ) : null}
          </button>
        ))}
      </div>

      <AdminCard title="Requests">
        {loading ? (
          <div className="space-y-2 p-5">
            {[0, 1, 2].map((index) => (
              <div key={index} className="h-16 animate-pulse rounded-xl bg-brand-cloud" />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <AdminEmptyState
            title="No consultation requests"
            description="Requests appear here as soon as a visitor picks a time on the website."
          />
        ) : (
          <div className="divide-y divide-brand-line">
            {groupedByDay.map(([day, dayBookings]) => (
              <div key={day}>
                <p className="bg-brand-cloud px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-brand-slate">
                  {day}
                </p>
                <ul className="divide-y divide-brand-line">
                  {dayBookings.map((booking) => (
                    <li
                      key={booking.id}
                      className="space-y-3 px-5 py-4"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                          <p className="truncate text-[14px] font-semibold text-ink">
                            {booking.fullName}
                            {booking.company ? (
                              <span className="font-normal text-brand-slate">
                                {" "}
                                · {booking.company}
                              </span>
                            ) : null}
                          </p>
                          <p className="truncate text-[12.5px] text-brand-slate">
                            {booking.service} ·{" "}
                            {new Intl.DateTimeFormat("en-GB", {
                              timeStyle: "short",
                              timeZone: "Asia/Kolkata",
                            }).format(new Date(booking.slotStart))}{" "}
                            IST · {booking.durationMinutes} minutes
                          </p>
                          <p className="truncate text-[12.5px] text-brand-slate">
                            {booking.email}
                            {booking.phone ? ` · ${booking.phone}` : ""}
                          </p>
                          {booking.notes ? (
                            <p className="mt-1.5 whitespace-pre-wrap text-[12.5px] leading-relaxed text-ink">
                              {booking.notes}
                            </p>
                          ) : null}
                        </div>

                        <StatusPill
                          label={
                            BOOKING_STATUS_LABELS[
                              (booking.status as keyof typeof BOOKING_STATUS_LABELS) ??
                                "requested"
                            ] ?? booking.status
                          }
                          tone={
                            booking.status === "confirmed"
                              ? "positive"
                              : booking.status === "cancelled"
                                ? "danger"
                                : booking.status === "requested"
                                  ? "info"
                                  : "neutral"
                          }
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label={`Change the stage of ${booking.fullName}'s booking`}
                          value={booking.status}
                          onChange={(event) =>
                            void patchBooking(booking.id, { status: event.target.value })
                          }
                          disabled={busy}
                          className="h-10 rounded-xl border border-brand-line bg-white px-3 text-[12.5px] text-ink"
                        >
                          {BOOKING_STATUSES.map((value) => (
                            <option key={value} value={value}>
                              {BOOKING_STATUS_LABELS[value]}
                            </option>
                          ))}
                        </select>

                        <select
                          aria-label={`Assign ${booking.fullName}'s booking`}
                          value={booking.assignedTo ?? ""}
                          onChange={(event) =>
                            void patchBooking(booking.id, {
                              assignedTo: event.target.value
                                ? Number(event.target.value)
                                : null,
                            })
                          }
                          disabled={busy}
                          className="h-10 rounded-xl border border-brand-line bg-white px-3 text-[12.5px] text-ink"
                        >
                          <option value="">Nobody assigned</option>
                          {staff.map((member) => (
                            <option key={member.id} value={member.id}>
                              {member.name}
                            </option>
                          ))}
                        </select>

                        {booking.status !== "cancelled" ? (
                          <button
                            type="button"
                            onClick={() =>
                              void patchBooking(booking.id, { status: "cancelled" })
                            }
                            disabled={busy}
                            className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-brand-magenta transition-colors hover:border-brand-magenta/40 disabled:opacity-50"
                          >
                            Cancel
                          </button>
                        ) : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </AdminCard>

      <AdminCard
        title="Open calendar"
        description="The times visitors can currently choose. This is the live calendar from the website."
      >
        {availability.length === 0 ? (
          <AdminEmptyState
            title="No open days"
            description="Check the availability settings above — every working day may be blocked."
          />
        ) : (
          <div className="space-y-4 p-5">
            {availability.slice(0, 7).map((day) => (
              <div key={day.date}>
                <p className="text-[12.5px] font-semibold text-ink">
                  {day.weekday} {day.label}
                  <span className="ml-2 text-[11.5px] font-normal text-brand-slate">
                    {day.slots.length} free{" "}
                    {day.slots.length === 1 ? "slot" : "slots"}
                  </span>
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {day.slots.slice(0, 12).map((slot) => (
                    <span
                      key={slot.start}
                      className="rounded-full bg-brand-cloud px-2.5 py-1 text-[11.5px] text-brand-slate"
                    >
                      {slot.time}
                    </span>
                  ))}
                  {day.slots.length > 12 ? (
                    <span className="rounded-full bg-brand-cloud px-2.5 py-1 text-[11.5px] text-brand-slate">
                      +{day.slots.length - 12} more
                    </span>
                  ) : null}
                  {day.slots.length === 0 ? (
                    <span className="text-[12px] text-brand-slate">
                      Fully booked
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </AdminCard>
    </div>
  );
}
