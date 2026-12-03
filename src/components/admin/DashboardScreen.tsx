"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Calendar,
  FileText,
  LayoutTemplate,
  Mail,
} from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  type StatusTone,
} from "@/components/admin/ui";

type DashboardData = {
  pages: { total: number; published: number; draft: number; scheduled: number };
  posts: { total: number; published: number; draft: number };
  portfolio: {
    total: number;
    published: number;
    client: number;
    internal: number;
    concept: number;
  };
  enquiries: {
    total: number;
    new: number;
    pending: number;
    won: number;
    thisMonth: number;
  };
  bookings: {
    total: number;
    requested: number;
    confirmed: number;
    cancelled: number;
  };
  recentActivity: {
    id: number;
    action: string;
    userEmail: string | null;
    module: string | null;
    createdAt: string;
  }[];
  recentLeads: {
    id: number;
    fullName: string;
    company: string | null;
    service: string;
    status: string;
    createdAt: string;
  }[];
  recentBookings: {
    id: number;
    fullName: string;
    service: string;
    slotStart: string;
    status: string;
  }[];
  health: {
    database: string;
    servicesRegistered: number;
    pageSections: number;
    adminUsers: number;
    unverifiedAdmins: number;
    enquiriesAwaitingEmail: number;
    analyticsConnected: boolean;
  };
  lastBackup: { fileName: string; createdAt: string } | null;
};

const STATUS_TONE: Record<string, "neutral" | "positive" | "warning" | "danger" | "info"> = {
  new: "info",
  requested: "info",
  contacted: "warning",
  qualified: "warning",
  proposal_sent: "warning",
  confirmed: "positive",
  published: "positive",
  won: "positive",
  lost: "danger",
  cancelled: "danger",
  draft: "neutral",
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function DashboardScreen() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/admin/dashboard", {
        cache: "no-store",
      });
      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        setError(payload.message ?? "We could not load the dashboard.");
        return;
      }
      setData(payload as DashboardData);
    } catch {
      setError("We could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title="Dashboard"
          description="Everything on this page is counted from the live database."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-2xl border border-brand-line bg-white"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="space-y-6">
        <AdminPageHeader title="Dashboard" />
        <AdminErrorState message={error} onRetry={() => void load()} />
      </div>
    );
  }

  if (!data) return null;

  const stats = [
    {
      label: "Enquiries",
      value: data.enquiries.total,
      detail: `${data.enquiries.new} new · ${data.enquiries.thisMonth} this month`,
      href: "/admin/leads",
      icon: Mail,
    },
    {
      label: "Consultations",
      value: data.bookings.total,
      detail: `${data.bookings.requested} awaiting confirmation`,
      href: "/admin/bookings",
      icon: Calendar,
    },
    {
      label: "Published pages",
      value: data.pages.published,
      detail: `${data.pages.draft} draft · ${data.pages.scheduled} scheduled`,
      href: "/admin/pages",
      icon: LayoutTemplate,
    },
    {
      label: "Articles",
      value: data.posts.published,
      detail: `${data.posts.draft} in draft`,
      href: "/admin/blog",
      icon: FileText,
    },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Dashboard"
        description="Every figure here is counted from the live database, so what you see is what the website is actually serving."
        actions={
          <Link
            href="/admin/pages"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            Open the page builder
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {error ? <AdminErrorState message={error} onRetry={() => void load()} /> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-2xl border border-brand-line bg-white p-5 transition-colors hover:border-brand-blue/40"
            >
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-semibold text-brand-slate">
                  {stat.label}
                </p>
                <Icon className="h-4 w-4 text-brand-blue" aria-hidden />
              </div>
              <p className="mt-3 font-display text-[30px] font-extrabold leading-none text-ink">
                {stat.value}
              </p>
              <p className="mt-2 text-[12px] text-brand-slate">{stat.detail}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <AdminCard
          title="Latest enquiries"
          description="The most recent enquiries submitted through the website."
          actions={
            <Link
              href="/admin/leads"
              className="text-[12.5px] font-semibold text-brand-blue hover:underline"
            >
              View all
            </Link>
          }
        >
          {data.recentLeads.length === 0 ? (
            <AdminEmptyState
              title="No enquiries yet"
              description="When someone uses the contact form, the enquiry appears here within seconds."
            />
          ) : (
            <ul className="divide-y divide-brand-line">
              {data.recentLeads.map((lead) => (
                <li
                  key={lead.id}
                  className="flex items-center justify-between gap-4 px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-ink">
                      {lead.fullName}
                      {lead.company ? (
                        <span className="font-normal text-brand-slate">
                          {" "}
                          · {lead.company}
                        </span>
                      ) : null}
                    </p>
                    <p className="truncate text-[12px] text-brand-slate">
                      {lead.service} · {formatDate(lead.createdAt)}
                    </p>
                  </div>
                  <StatusPill
                    label={lead.status.replace(/_/g, " ")}
                    tone={STATUS_TONE[lead.status] ?? "neutral"}
                  />
                </li>
              ))}
            </ul>
          )}
        </AdminCard>

        <AdminCard
          title="Consultation requests"
          description="Discovery calls requested through the booking calendar."
          actions={
            <Link
              href="/admin/bookings"
              className="text-[12.5px] font-semibold text-brand-blue hover:underline"
            >
              View all
            </Link>
          }
        >
          {data.recentBookings.length === 0 ? (
            <AdminEmptyState
              title="No consultation requests"
              description="Requests appear here as soon as a visitor picks a time."
            />
          ) : (
            <ul className="divide-y divide-brand-line">
              {data.recentBookings.map((booking) => (
                <li
                  key={booking.id}
                  className="flex items-center justify-between gap-4 px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-ink">
                      {booking.fullName}
                    </p>
                    <p className="truncate text-[12px] text-brand-slate">
                      {booking.service} · {formatDate(booking.slotStart)}
                    </p>
                  </div>
                  <StatusPill
                    label={booking.status.replace(/_/g, " ")}
                    tone={STATUS_TONE[booking.status] ?? "neutral"}
                  />
                </li>
              ))}
            </ul>
          )}
        </AdminCard>

        <AdminCard
          title="Recent changes"
          description="A record of who changed what, and when."
          actions={
            <Link
              href="/admin/activity"
              className="text-[12.5px] font-semibold text-brand-blue hover:underline"
            >
              Full history
            </Link>
          }
        >
          {data.recentActivity.length === 0 ? (
            <AdminEmptyState
              title="Nothing logged yet"
              description="Changes made in the dashboard are recorded here."
            />
          ) : (
            <ul className="divide-y divide-brand-line">
              {data.recentActivity.map((entry) => (
                <li key={entry.id} className="px-5 py-3.5">
                  <p className="text-[13.5px] text-ink">
                    <span className="font-semibold">{entry.action}</span>
                  </p>
                  <p className="text-[12px] text-brand-slate">
                    {entry.userEmail ?? "System"} · {formatDate(entry.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </AdminCard>

        <AdminCard
          title="Site health"
          description="Facts we can check right now."
        >
          <dl className="divide-y divide-brand-line">
            {([
              {
                label: "Database connection",
                value:
                  data.health.database === "connected"
                    ? "Connected"
                    : "Not connected",
                tone: data.health.database === "connected" ? "positive" : "danger",
              },
              {
                label: "Services published",
                value: String(data.health.servicesRegistered),
                tone: "neutral",
              },
              {
                label: "Page blocks on the site",
                value: String(data.health.pageSections),
                tone: "neutral",
              },
              {
                label: "Team accounts",
                value: `${data.health.adminUsers}${
                  data.health.unverifiedAdmins
                    ? ` (${data.health.unverifiedAdmins} email not yet verified)`
                    : ""
                }`,
                tone: data.health.unverifiedAdmins ? "warning" : "neutral",
              },
              {
                label: "Enquiries whose email did not send",
                value: String(data.health.enquiriesAwaitingEmail),
                tone: data.health.enquiriesAwaitingEmail ? "warning" : "neutral",
              },
              {
                label: "Reporting provider",
                value: data.health.analyticsConnected ? "Connected" : "Not connected",
                tone: data.health.analyticsConnected ? "positive" : "neutral",
              },
              {
                label: "Last backup",
                value: data.lastBackup
                  ? `${data.lastBackup.fileName} · ${formatDate(data.lastBackup.createdAt)}`
                  : "None taken yet",
                tone: data.lastBackup ? "neutral" : "warning",
              },
            ] satisfies { label: string; value: string; tone: StatusTone }[]).map(
              (row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 px-5 py-3.5"
                >
                  <dt className="text-[13px] text-brand-slate">{row.label}</dt>
                  <dd className="text-right">
                    <StatusPill label={row.value} tone={row.tone} />
                  </dd>
                </div>
              ),
            )}
          </dl>
        </AdminCard>
      </div>

      <AdminCard
        title="Quick actions"
        description="The things you will want to do most often."
      >
        <div className="grid gap-3 p-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Edit the homepage", href: "/admin/pages", icon: LayoutTemplate },
            { label: "Write an article", href: "/admin/blog", icon: FileText },
            { label: "Upload an image", href: "/admin/media", icon: Briefcase },
            { label: "Change contact details", href: "/admin/settings", icon: Mail },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href + action.label}
                href={action.href}
                className="flex min-h-11 items-center gap-3 rounded-xl border border-brand-line px-4 py-3 text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
              >
                <Icon className="h-4 w-4 text-brand-blue" aria-hidden />
                {action.label}
              </Link>
            );
          })}
        </div>
      </AdminCard>
    </div>
  );
}
