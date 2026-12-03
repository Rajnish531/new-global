"use client";

import { useCallback, useEffect, useState } from "react";
import { Search } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  inputClass,
} from "@/components/admin/ui";
import { adminFetch, formatDateTime } from "@/components/admin/api";

type Entry = {
  id: number;
  userEmail: string | null;
  action: string;
  module: string | null;
  entity: string | null;
  entityId: string | null;
  detail: string | null;
  createdAt: string;
};

export function ActivityScreen() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [modules, setModules] = useState<string[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [module, setModule] = useState("all");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    const query = new URLSearchParams();
    query.set("page", String(page));
    if (search.trim()) query.set("search", search.trim());
    if (module !== "all") query.set("module", module);

    const result = await adminFetch<{
      entries: Entry[];
      total: number;
      modules: string[];
    }>(`/api/admin/activity?${query.toString()}`);

    if (!result.ok) {
      setError(result.message ?? "We could not load the activity log.");
      setLoading(false);
      return;
    }

    setEntries(result.data?.entries ?? []);
    setTotal(result.data?.total ?? 0);
    setModules(result.data?.modules ?? []);
    setLoading(false);
  }, [page, search, module]);

  useEffect(() => {
    void load();
  }, [load]);

  const pageSize = 50;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Activity log"
        description="A record of who changed what, and when. Useful when you need to know who made a change."
      />

      {error ? (
        <AdminErrorState message={error} onRetry={() => void load()} />
      ) : null}

      <AdminCard>
        <div className="flex flex-col gap-3 border-b border-brand-line p-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate"
              aria-hidden
            />
            <input
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search the log…"
              aria-label="Search the activity log"
              className={`${inputClass} pl-10`}
            />
          </div>
          <select
            value={module}
            onChange={(event) => {
              setModule(event.target.value);
              setPage(1);
            }}
            aria-label="Filter by module"
            className={`${inputClass} sm:w-56`}
          >
            <option value="all">Every module</option>
            {modules.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="space-y-2 p-5">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="h-12 animate-pulse rounded-xl bg-brand-cloud" />
            ))}
          </div>
        ) : entries.length === 0 ? (
          <AdminEmptyState
            title="Nothing recorded yet"
            description="Every change made in the dashboard appears here."
          />
        ) : (
          <ul className="divide-y divide-brand-line">
            {entries.map((entry) => (
              <li key={entry.id} className="px-5 py-3.5">
                <p className="text-[13.5px] text-ink">
                  <span className="font-semibold">{entry.action}</span>
                  {entry.detail ? (
                    <span className="text-brand-slate"> — {entry.detail}</span>
                  ) : null}
                </p>
                <p className="text-[12px] text-brand-slate">
                  {entry.userEmail ?? "System"}
                  {entry.module ? ` · ${entry.module}` : ""} ·{" "}
                  {formatDateTime(entry.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        )}

        {total > pageSize ? (
          <div className="flex items-center justify-between gap-3 border-t border-brand-line p-4">
            <p className="text-[12.5px] text-brand-slate">
              Page {page} of {Math.ceil(total / pageSize)}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                disabled={page === 1}
                className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPage((value) => value + 1)}
                disabled={page * pageSize >= total}
                className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </AdminCard>
    </div>
  );
}
