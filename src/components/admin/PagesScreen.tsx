"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
} from "@/components/admin/ui";
import { adminFetch } from "@/components/admin/api";

type PageRow = {
  id: number;
  slug: string;
  title: string;
  pageType: string;
  status: string;
  isSystem: boolean;
  sectionCount: number;
  updatedAt: string;
  publishedAt: string | null;
  scheduledAt: string | null;
};

const STATUS_TONE: Record<string, "neutral" | "positive" | "warning" | "danger" | "info"> = {
  published: "positive",
  draft: "neutral",
  scheduled: "info",
  archived: "warning",
};

export function PagesScreen() {
  const [pages, setPages] = useState<PageRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await adminFetch<{ pages: PageRow[] }>("/api/admin/pages");
    if (!result.ok) {
      setError(result.message ?? "We could not load the pages.");
      setLoading(false);
      return;
    }
    setPages(result.data?.pages ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return pages;
    return pages.filter(
      (page) =>
        page.title.toLowerCase().includes(term) ||
        page.slug.toLowerCase().includes(term),
    );
  }, [pages, search]);

  async function createPage(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setSaveError(null);

    const result = await adminFetch<{ page: PageRow }>("/api/admin/pages", {
      method: "POST",
      json: { title, slug: slug || title },
    });

    setSaving(false);

    if (!result.ok) {
      setSaveError(result.message ?? "The page could not be created.");
      return;
    }

    window.location.href = `/admin/pages/${result.data?.page.id}`;
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Pages"
        description="Every page on the website. Open one to arrange its blocks, change the wording and publish it."
        actions={
          <button
            type="button"
            onClick={() => setShowForm((value) => !value)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            New page
          </button>
        }
      />

      {showForm ? (
        <AdminCard title="Create a page">
          <form onSubmit={createPage} className="space-y-4 p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="page-title"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Page title
                </label>
                <input
                  id="page-title"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  required
                  maxLength={200}
                  placeholder="Case studies"
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="page-slug"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Page address
                </label>
                <input
                  id="page-slug"
                  value={slug}
                  onChange={(event) => setSlug(event.target.value)}
                  maxLength={160}
                  placeholder="case-studies"
                  className={inputClass}
                />
                <p className="text-[11.5px] text-brand-slate">
                  Leave blank to use the title. The address becomes /case-studies.
                </p>
              </div>
            </div>

            {saveError ? (
              <p className="rounded-xl border border-brand-magenta/30 bg-brand-magenta/[0.04] px-4 py-3 text-[13px] text-ink">
                {saveError}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={saving || !title.trim()}
                className="inline-flex h-11 items-center rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {saving ? "Creating…" : "Create and open the builder"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setTitle("");
                  setSlug("");
                  setSaveError(null);
                }}
                className="inline-flex h-11 items-center rounded-full border border-brand-line bg-white px-5 text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
              >
                Cancel
              </button>
            </div>
          </form>
        </AdminCard>
      ) : null}

      <AdminCard>
        <div className="border-b border-brand-line p-4">
          <div className="relative max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate"
              aria-hidden
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search pages…"
              aria-label="Search pages"
              className={`${inputClass} pl-10`}
            />
          </div>
        </div>

        {loading ? (
          <div className="space-y-2 p-5">
            {[0, 1, 2, 3].map((index) => (
              <div
                key={index}
                className="h-12 animate-pulse rounded-xl bg-brand-cloud"
              />
            ))}
          </div>
        ) : error ? (
          <div className="p-5">
            <AdminErrorState message={error} onRetry={() => void load()} />
          </div>
        ) : filtered.length === 0 ? (
          <AdminEmptyState
            title={search ? "No page matches that search" : "No pages yet"}
            description={
              search
                ? "Try a shorter word, or clear the search to see every page."
                : "Create your first page to start building the site."
            }
          />
        ) : (
          <ul className="divide-y divide-brand-line">
            {filtered.map((page) => (
              <li key={page.id}>
                <Link
                  href={`/admin/pages/${page.id}`}
                  className="flex flex-col gap-2 px-5 py-4 transition-colors hover:bg-brand-cloud sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-ink">
                      {page.title}
                      {page.isSystem ? (
                        <span className="ml-2 text-[11.5px] font-normal text-brand-slate">
                          Built-in page
                        </span>
                      ) : null}
                    </p>
                    <p className="truncate text-[12.5px] text-brand-slate">
                      /{page.slug} · {page.sectionCount} block
                      {page.sectionCount === 1 ? "" : "s"}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusPill
                      label={page.status}
                      tone={STATUS_TONE[page.status] ?? "neutral"}
                    />
                    <span className="text-[12px] text-brand-slate">
                      {page.pageType}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </AdminCard>
    </div>
  );
}
