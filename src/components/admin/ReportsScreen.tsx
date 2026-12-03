"use client";

import { useCallback, useEffect, useState } from "react";
import { BarChart3, TrendingDown, TrendingUp } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
} from "@/components/admin/ui";
import { adminFetch } from "@/components/admin/api";

type MonthPoint = { month: string; total: number };
type ServicePoint = { service: string; total: number };

type Report = {
  connected: boolean;
  provider: string | null;
  traffic: unknown;
  firstParty: {
    enquiriesThisMonth: number;
    enquiriesLastMonth: number;
    enquiriesChange: number | null;
    enquiriesByMonth: MonthPoint[];
    enquiriesByService: ServicePoint[];
    bookings: {
      total: number;
      requested: number;
      confirmed: number;
      cancelled: number;
      thisMonth: number;
    };
    pages: { total: number; published: number };
    posts: { total: number; published: number };
  };
  providers: { key: string; name: string; isEnabled: boolean; status: string }[];
  message: string;
};

function StatTile({
  label,
  value,
  hint,
}: {
  label: string;
  value: string | number;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl border border-brand-line bg-white px-4 py-4">
      <p className="text-[12px] font-semibold uppercase tracking-wide text-brand-slate">
        {label}
      </p>
      <p className="mt-2 font-display text-[26px] font-extrabold text-ink">
        {value}
      </p>
      {hint ? (
        <p className="mt-1 text-[12px] leading-relaxed text-brand-slate">{hint}</p>
      ) : null}
    </div>
  );
}

export function ReportsScreen() {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const result = await adminFetch<Report>("/api/admin/analytics");

    if (!result.ok) {
      setError(result.message ?? "We could not load the reports.");
      setLoading(false);
      return;
    }

    setReport(result.data ?? null);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const firstParty = report?.firstParty;
  const maxMonthly = Math.max(
    1,
    ...(firstParty?.enquiriesByMonth.map((point) => point.total) ?? [1]),
  );
  const maxService = Math.max(
    1,
    ...(firstParty?.enquiriesByService.map((point) => point.total) ?? [1]),
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Reports"
        description="Figures from this site's own records, plus visitor figures from any traffic provider you have connected. Nothing on this screen is estimated or filled in."
      />

      {error ? (
        <AdminErrorState message={error} onRetry={() => void load()} />
      ) : null}

      {loading ? (
        <div className="space-y-3">
          <div className="h-24 animate-pulse rounded-2xl bg-white" />
          <div className="h-64 animate-pulse rounded-2xl bg-white" />
        </div>
      ) : report ? (
        <>
          <AdminCard
            title="Visitor figures"
            description="Traffic data needs a connected provider."
            actions={
              <StatusPill
                label={report.connected ? "Connected" : "Not connected"}
                tone={report.connected ? "positive" : "warning"}
              />
            }
          >
            <div className="space-y-3 p-5">
              <p className="text-[13.5px] leading-relaxed text-ink">
                {report.message}
              </p>
              {!report.connected ? (
                <a
                  href="/admin/integrations"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <BarChart3 className="h-4 w-4" />
                  Go to integrations
                </a>
              ) : null}
            </div>
          </AdminCard>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatTile
              label="Enquiries this month"
              value={firstParty?.enquiriesThisMonth ?? 0}
              hint={
                firstParty?.enquiriesChange === null ||
                firstParty?.enquiriesChange === undefined
                  ? "No enquiries last month to compare with."
                  : `${firstParty.enquiriesChange >= 0 ? "Up" : "Down"} ${Math.abs(firstParty.enquiriesChange)}% on last month`
              }
            />
            <StatTile
              label="Consultations booked"
              value={firstParty?.bookings.thisMonth ?? 0}
              hint={`${firstParty?.bookings.confirmed ?? 0} confirmed, ${firstParty?.bookings.requested ?? 0} awaiting confirmation`}
            />
            <StatTile
              label="Live pages"
              value={firstParty?.pages.published ?? 0}
              hint={`${firstParty?.pages.total ?? 0} pages in total`}
            />
            <StatTile
              label="Published articles"
              value={firstParty?.posts.published ?? 0}
              hint={`${firstParty?.posts.total ?? 0} articles in total`}
            />
          </div>

          <AdminCard
            title="Enquiries by month"
            description="Counted from the enquiries submitted through the website."
          >
            {!firstParty?.enquiriesByMonth.length ? (
              <AdminEmptyState
                title="No enquiries recorded yet"
                description="Once a visitor sends an enquiry through the website, it appears here by month."
              />
            ) : (
              <ul className="space-y-3 p-5">
                {firstParty.enquiriesByMonth.map((point) => (
                  <li key={point.month} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[13px] font-semibold text-ink">
                        {point.month}
                      </span>
                      <span className="text-[13px] text-brand-slate">
                        {point.total}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-brand-cloud">
                      <div
                        className="h-full rounded-full bg-brand-blue"
                        style={{
                          width: `${Math.round((point.total / maxMonthly) * 100)}%`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>

          <AdminCard
            title="Which services people ask about"
            description="Taken from the service each enquiry selected on the website."
          >
            {!firstParty?.enquiriesByService.length ? (
              <AdminEmptyState
                title="Nothing to show yet"
                description="When visitors choose a service on the contact form, it is counted here."
              />
            ) : (
              <ul className="space-y-3 p-5">
                {firstParty.enquiriesByService.map((point) => (
                  <li key={point.service} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[13px] font-semibold text-ink">
                        {point.service}
                      </span>
                      <span className="text-[13px] text-brand-slate">
                        {point.total}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-brand-cloud">
                      <div
                        className="h-full rounded-full bg-brand-teal"
                        style={{
                          width: `${Math.round((point.total / maxService) * 100)}%`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>

          <AdminCard title="Change since last month">
            <div className="flex flex-wrap items-center gap-3 p-5">
              {firstParty?.enquiriesChange === null ||
              firstParty?.enquiriesChange === undefined ? (
                <p className="text-[13.5px] text-ink">
                  There were no enquiries last month, so there is nothing to
                  compare this month with.
                </p>
              ) : (
                <>
                  {firstParty.enquiriesChange >= 0 ? (
                    <TrendingUp className="h-5 w-5 text-brand-teal" />
                  ) : (
                    <TrendingDown className="h-5 w-5 text-brand-magenta" />
                  )}
                  <p className="text-[13.5px] text-ink">
                    Enquiries are{" "}
                    <span className="font-semibold">
                      {Math.abs(firstParty.enquiriesChange)}%{" "}
                      {firstParty.enquiriesChange >= 0 ? "higher" : "lower"}
                    </span>{" "}
                    than last month ({firstParty.enquiriesThisMonth} compared
                    with {firstParty.enquiriesLastMonth}).
                  </p>
                </>
              )}
            </div>
          </AdminCard>
        </>
      ) : null}
    </div>
  );
}
