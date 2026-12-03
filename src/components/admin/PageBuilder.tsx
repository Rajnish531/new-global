"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  History,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import {
  AdminCard,
  AdminEmptyState,
  AdminErrorState,
  AdminPageHeader,
  StatusPill,
  inputClass,
  textareaClass,
} from "@/components/admin/ui";
import { adminFetch, formatDateTime } from "@/components/admin/api";
import {
  BACKGROUND_VARIANTS,
  BLOCK_CATALOGUE,
  LAYOUT_VARIANTS,
  blockDefinition,
} from "@/lib/admin/block-catalogue";

type Section = {
  id: number;
  blockType: string;
  title: string | null;
  subtitle: string | null;
  content: Record<string, unknown>;
  settings: Record<string, unknown>;
  isVisible: boolean;
  sortOrder: number;
};

type PageRow = {
  id: number;
  slug: string;
  title: string;
  status: string;
  isSystem: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  focusKeyword: string | null;
  noindex: boolean;
  publishedAt: string | null;
  scheduledAt: string | null;
};

type Revision = {
  id: number;
  version: number;
  label: string | null;
  createdByEmail: string | null;
  createdAt: string;
};

const STATUS_TONE: Record<string, "neutral" | "positive" | "warning" | "danger" | "info"> = {
  published: "positive",
  draft: "neutral",
  scheduled: "info",
  archived: "warning",
};

export function PageBuilder({ pageId }: { pageId: number }) {
  const [page, setPage] = useState<PageRow | null>(null);
  const [sections, setSections] = useState<Section[]>([]);
  const [revisions, setRevisions] = useState<Revision[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [openId, setOpenId] = useState<number | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [scheduleAt, setScheduleAt] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await adminFetch<{
      page: PageRow;
      sections: Section[];
      revisions: Revision[];
    }>(`/api/admin/pages/${pageId}`);

    if (!result.ok) {
      setError(result.message ?? "We could not load this page.");
      setLoading(false);
      return;
    }

    setPage(result.data?.page ?? null);
    setSections(result.data?.sections ?? []);
    setRevisions(result.data?.revisions ?? []);
    setLoading(false);
  }, [pageId]);

  useEffect(() => {
    void load();
  }, [load]);

  const groupedBlocks = useMemo(() => {
    const home = BLOCK_CATALOGUE.filter((block) => block.group === "Home");
    const general = BLOCK_CATALOGUE.filter((block) => block.group === "General");
    return { home, general };
  }, []);

  async function addBlock(blockType: string) {
    const result = await adminFetch<{ section: Section }>(
      `/api/admin/pages/${pageId}/sections`,
      { method: "POST", json: { blockType } },
    );

    if (!result.ok) {
      setError(result.message ?? "That block could not be added.");
      return;
    }

    setSections((current) => [...current, result.data!.section]);
    setShowAdd(false);
    setNotice("The block was added. Fill in its content below.");
  }

  async function patchSection(
    sectionId: number,
    payload: Record<string, unknown>,
    successMessage?: string,
  ) {
    setSavingId(sectionId);
    const result = await adminFetch<{ section: Section }>(
      `/api/admin/pages/${pageId}/sections`,
      { method: "PATCH", json: { sectionId, ...payload } },
    );
    setSavingId(null);

    if (!result.ok) {
      setError(result.message ?? "That change could not be saved.");
      return;
    }

    setSections((current) =>
      current.map((section) =>
        section.id === sectionId ? (result.data!.section as Section) : section,
      ),
    );
    if (successMessage) setNotice(successMessage);
  }

  async function removeSection(sectionId: number) {
    const result = await adminFetch<{ deleted: boolean }>(
      `/api/admin/pages/${pageId}/sections`,
      { method: "DELETE", json: { sectionId } },
    );

    if (!result.ok) {
      setError(result.message ?? "That block could not be removed.");
      return;
    }

    setSections((current) => current.filter((section) => section.id !== sectionId));
    setNotice("The block was removed from the page.");
  }

  async function move(sectionId: number, direction: -1 | 1) {
    const index = sections.findIndex((section) => section.id === sectionId);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= sections.length) return;

    const next = [...sections];
    [next[index], next[target]] = [next[target], next[index]];
    setSections(next);

    const result = await adminFetch(
      `/api/admin/pages/${pageId}/sections`,
      { method: "PATCH", json: { order: next.map((section) => section.id) } },
    );

    if (!result.ok) {
      setError(result.message ?? "The new order could not be saved.");
      void load();
    }
  }

  async function changeStatus(status: string) {
    const result = await adminFetch<{ page: PageRow }>(
      `/api/admin/pages/${pageId}/publish`,
      {
        method: "POST",
        json:
          status === "scheduled"
            ? { status, scheduledAt: scheduleAt }
            : { status },
      },
    );

    if (!result.ok) {
      setError(result.message ?? "The publishing status could not be changed.");
      return;
    }

    setPage(result.data?.page ?? null);
    setNotice(
      status === "published"
        ? "The page is published and live on the website."
        : status === "draft"
          ? "The page is back in draft. It is not visible to visitors."
          : status === "scheduled"
            ? "The page will publish automatically at the time you chose."
            : "The page is archived. Its address still works but it is no longer in the menu.",
    );
  }

  async function restoreRevision(revisionId: number) {
    const result = await adminFetch(
      `/api/admin/pages/${pageId}/publish`,
      { method: "PUT", json: { revisionId } },
    );

    if (!result.ok) {
      setError(result.message ?? "That version could not be restored.");
      return;
    }

    setShowHistory(false);
    setNotice("The earlier version has been restored.");
    void load();
  }

  async function savePageSettings(payload: Record<string, unknown>) {
    const result = await adminFetch<{ page: PageRow }>(
      `/api/admin/pages/${pageId}`,
      { method: "PATCH", json: payload },
    );

    if (!result.ok) {
      setError(result.message ?? "Those settings could not be saved.");
      return;
    }

    setPage(result.data?.page ?? null);
    setNotice("Saved.");
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-9 w-56 animate-pulse rounded-lg bg-brand-cloud" />
        <div className="h-40 animate-pulse rounded-2xl bg-white" />
      </div>
    );
  }

  if (error && !page) {
    return (
      <div className="space-y-6">
        <AdminPageHeader title="Page" />
        <AdminErrorState message={error} onRetry={() => void load()} />
      </div>
    );
  }

  if (!page) return null;

  return (
    <div className="space-y-6">
      <Link
        href="/admin/pages"
        className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-brand-slate transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All pages
      </Link>

      <AdminPageHeader
        title={page.title}
        description={`/${page.slug} — ${sections.length} block${sections.length === 1 ? "" : "s"} on this page.`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill
              label={page.status}
              tone={STATUS_TONE[page.status] ?? "neutral"}
            />
            <a
              href={`/${page.slug === "/" ? "" : page.slug}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-brand-line bg-white px-4 text-[13px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
            >
              <Eye className="h-4 w-4" />
              View page
            </a>
          </div>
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

      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-[16px] font-bold text-ink">
              Blocks on this page
            </h2>
            <button
              type="button"
              onClick={() => setShowAdd((value) => !value)}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
            >
              <Plus className="h-4 w-4" />
              Add a block
            </button>
          </div>

          {showAdd ? (
            <AdminCard
              title="Add a block"
              description="Homepage blocks are built for the homepage. General blocks work on any page."
            >
              <div className="grid gap-4 p-5 sm:grid-cols-2">
                {(
                  [
                    ["Home", groupedBlocks.home],
                    ["General", groupedBlocks.general],
                  ] as const
                ).map(([groupName, blocks]) => (
                  <div key={groupName}>
                    <p className="mb-2 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-brand-slate">
                      {groupName}
                    </p>
                    <ul className="space-y-2">
                      {blocks.map((block) => (
                        <li key={block.type}>
                          <button
                            type="button"
                            onClick={() => void addBlock(block.type)}
                            className="w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-left transition-colors hover:border-brand-blue/40"
                          >
                            <p className="text-[13.5px] font-semibold text-ink">
                              {block.label}
                            </p>
                            <p className="mt-1 text-[12px] leading-relaxed text-brand-slate">
                              {block.description}
                            </p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </AdminCard>
          ) : null}

          {sections.length === 0 ? (
            <AdminCard>
              <AdminEmptyState
                title="This page has no blocks yet"
                description="Add your first block to start building the page. Every block can be reordered, hidden and edited."
                action={
                  <button
                    type="button"
                    onClick={() => setShowAdd(true)}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white"
                  >
                    <Plus className="h-4 w-4" />
                    Add a block
                  </button>
                }
              />
            </AdminCard>
          ) : (
            <ul className="space-y-3">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <SectionCard
                    section={section}
                    definition={blockDefinition(section.blockType)}
                    isFirst={index === 0}
                    isLast={index === sections.length - 1}
                    isSaving={savingId === section.id}
                    isOpen={openId === section.id}
                    onToggle={() =>
                      setOpenId((current) =>
                        current === section.id ? null : section.id,
                      )
                    }
                    onMove={(direction) => void move(section.id, direction)}
                    onSave={(payload, message) =>
                      void patchSection(section.id, payload, message)
                    }
                    onRemove={() => void removeSection(section.id)}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="space-y-4">
          <AdminCard title="Publishing">
            <div className="space-y-3 p-5">
              <button
                type="button"
                onClick={() => void changeStatus("published")}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-blue text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Save className="h-4 w-4" />
                Publish now
              </button>
              <button
                type="button"
                onClick={() => void changeStatus("draft")}
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-brand-line bg-white text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
              >
                Move back to draft
              </button>

              <div className="space-y-1.5 border-t border-brand-line pt-3">
                <label
                  htmlFor="schedule-at"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Schedule for later
                </label>
                <input
                  id="schedule-at"
                  type="datetime-local"
                  value={scheduleAt}
                  onChange={(event) => setScheduleAt(event.target.value)}
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={() => void changeStatus("scheduled")}
                  disabled={!scheduleAt}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-brand-line bg-white text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 disabled:opacity-50"
                >
                  Schedule this page
                </button>
              </div>

              <div className="space-y-1.5 border-t border-brand-line pt-3">
                <button
                  type="button"
                  onClick={() => void changeStatus("archived")}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full border border-brand-line bg-white text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                >
                  Archive the page
                </button>
                <p className="text-[11.5px] leading-relaxed text-brand-slate">
                  An archived page keeps its address working but is no longer shown
                  in the menu.
                </p>
              </div>

              <p className="border-t border-brand-line pt-3 text-[12px] text-brand-slate">
                {page.publishedAt
                  ? `Last published ${formatDateTime(page.publishedAt)}`
                  : "Not published yet."}
                {page.scheduledAt
                  ? ` Scheduled for ${formatDateTime(page.scheduledAt)}.`
                  : ""}
              </p>
            </div>
          </AdminCard>

          <AdminCard
            title="Version history"
            description="A snapshot is saved each time the status changes."
            actions={
              <button
                type="button"
                onClick={() => setShowHistory((value) => !value)}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-blue hover:underline"
              >
                <History className="h-3.5 w-3.5" />
                {showHistory ? "Hide" : "Show"}
              </button>
            }
          >
            {showHistory ? (
              revisions.length === 0 ? (
                <AdminEmptyState
                  title="No saved versions yet"
                  description="A version is saved each time you publish or archive this page."
                />
              ) : (
                <ul className="divide-y divide-brand-line">
                  {revisions.map((revision) => (
                    <li
                      key={revision.id}
                      className="flex items-center justify-between gap-3 px-5 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-ink">
                          Version {revision.version}
                          {revision.label ? ` — ${revision.label}` : ""}
                        </p>
                        <p className="truncate text-[11.5px] text-brand-slate">
                          {revision.createdByEmail ?? "Unknown"} ·{" "}
                          {formatDateTime(revision.createdAt)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void restoreRevision(revision.id)}
                        className="shrink-0 rounded-full border border-brand-line px-3 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                      >
                        Restore
                      </button>
                    </li>
                  ))}
                </ul>
              )
            ) : (
              <p className="px-5 py-4 text-[12.5px] text-brand-slate">
                {revisions.length} saved version
                {revisions.length === 1 ? "" : "s"}. Open this to roll the page
                back to an earlier state.
              </p>
            )}
          </AdminCard>

          <AdminCard title="Search listing">
            <div className="space-y-4 p-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="seo-title"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Title in search results
                </label>
                <input
                  id="seo-title"
                  defaultValue={page.seoTitle ?? ""}
                  onBlur={(event) =>
                    void savePageSettings({ seoTitle: event.target.value })
                  }
                  maxLength={200}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="seo-description"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Description in search results
                </label>
                <textarea
                  id="seo-description"
                  defaultValue={page.seoDescription ?? ""}
                  onBlur={(event) =>
                    void savePageSettings({ seoDescription: event.target.value })
                  }
                  rows={4}
                  maxLength={500}
                  className={textareaClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="focus-keyword"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Focus phrase
                </label>
                <input
                  id="focus-keyword"
                  defaultValue={page.focusKeyword ?? ""}
                  onBlur={(event) =>
                    void savePageSettings({ focusKeyword: event.target.value })
                  }
                  maxLength={120}
                  className={inputClass}
                />
              </div>
              <label className="flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={page.noindex}
                  onChange={(event) =>
                    void savePageSettings({ noindex: event.target.checked })
                  }
                  className="mt-0.5 h-4 w-4 rounded border-brand-line"
                />
                <span className="text-[12.5px] leading-relaxed text-ink">
                  Keep this page out of search results
                </span>
              </label>
            </div>
          </AdminCard>
        </aside>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * One block on the page
 * ------------------------------------------------------------------ */

function SectionCard({
  section,
  definition,
  isFirst,
  isLast,
  isSaving,
  isOpen,
  onToggle,
  onMove,
  onSave,
  onRemove,
}: {
  section: Section;
  definition: ReturnType<typeof blockDefinition>;
  isFirst: boolean;
  isLast: boolean;
  isSaving: boolean;
  isOpen: boolean;
  onToggle: () => void;
  onMove: (direction: -1 | 1) => void;
  onSave: (payload: Record<string, unknown>, message?: string) => void;
  onRemove: () => void;
}) {
  const [content, setContent] = useState<Record<string, unknown>>(
    section.content ?? {},
  );
  const [title, setTitle] = useState(section.title ?? "");
  const [subtitle, setSubtitle] = useState(section.subtitle ?? "");
  const [confirmRemove, setConfirmRemove] = useState(false);

  useEffect(() => {
    setContent(section.content ?? {});
    setTitle(section.title ?? "");
    setSubtitle(section.subtitle ?? "");
  }, [section.id, section.content, section.title, section.subtitle]);

  const fields = definition?.fields ?? {};
  const items = Array.isArray(content.items)
    ? (content.items as Record<string, unknown>[])
    : [];

  function setContentValue(key: string, value: unknown) {
    setContent((current) => ({ ...current, [key]: value }));
  }

  function updateItem(index: number, key: string, value: string) {
    setContent((current) => {
      const nextItems = [...items];
      nextItems[index] = { ...nextItems[index], [key]: value };
      return { ...current, items: nextItems };
    });
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-brand-line bg-white">
      <div className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-semibold text-ink">
            {title || definition?.label || section.blockType}
          </p>
          <p className="truncate text-[12px] text-brand-slate">
            {definition?.label ?? section.blockType}
            {section.isVisible ? "" : " · hidden"}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onMove(-1)}
            disabled={isFirst}
            aria-label="Move this block up"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-line text-brand-slate transition-colors hover:border-brand-blue/40 hover:text-ink disabled:opacity-35"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onMove(1)}
            disabled={isLast}
            aria-label="Move this block down"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-line text-brand-slate transition-colors hover:border-brand-blue/40 hover:text-ink disabled:opacity-35"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              onSave({ isVisible: !section.isVisible }, "Saved.")
            }
            aria-label={section.isVisible ? "Hide this block" : "Show this block"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-brand-line text-brand-slate transition-colors hover:border-brand-blue/40 hover:text-ink"
          >
            {section.isVisible ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex h-9 items-center rounded-lg border border-brand-line px-3 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
          >
            {isOpen ? "Close" : "Edit"}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div className="space-y-4 border-t border-brand-line p-4 sm:p-5">
          {fields.title || fields.subtitle ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.title ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor={`title-${section.id}`}
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Heading
                  </label>
                  <input
                    id={`title-${section.id}`}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    maxLength={240}
                    className={inputClass}
                  />
                </div>
              ) : null}
              {fields.subtitle ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor={`subtitle-${section.id}`}
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Supporting text
                  </label>
                  <input
                    id={`subtitle-${section.id}`}
                    value={subtitle}
                    onChange={(event) => setSubtitle(event.target.value)}
                    maxLength={2000}
                    className={inputClass}
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          {fields.eyebrow ? (
            <div className="space-y-1.5">
              <label
                htmlFor={`eyebrow-${section.id}`}
                className="block text-[12.5px] font-semibold text-ink"
              >
                Small label above the heading
              </label>
              <input
                id={`eyebrow-${section.id}`}
                value={String(content.eyebrow ?? "")}
                onChange={(event) =>
                  setContentValue("eyebrow", event.target.value)
                }
                maxLength={120}
                className={inputClass}
              />
            </div>
          ) : null}

          {fields.text || fields.body ? (
            <div className="space-y-1.5">
              <label
                htmlFor={`text-${section.id}`}
                className="block text-[12.5px] font-semibold text-ink"
              >
                {fields.body ? "Main text" : "Text"}
              </label>
              <textarea
                id={`text-${section.id}`}
                value={String(content[fields.body ? "body" : "text"] ?? "")}
                onChange={(event) =>
                  setContentValue(
                    fields.body ? "body" : "text",
                    event.target.value,
                  )
                }
                rows={4}
                maxLength={fields.body ? 20000 : 6000}
                className={textareaClass}
              />
            </div>
          ) : null}

          {fields.image ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor={`image-${section.id}`}
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Image address
                </label>
                <input
                  id={`image-${section.id}`}
                  value={String(content.image ?? "")}
                  onChange={(event) =>
                    setContentValue("image", event.target.value)
                  }
                  placeholder="/uploads/general/example.webp"
                  className={inputClass}
                />
              </div>
              {fields.imageAlt ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor={`image-alt-${section.id}`}
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Image description
                  </label>
                  <input
                    id={`image-alt-${section.id}`}
                    value={String(content.imageAlt ?? "")}
                    onChange={(event) =>
                      setContentValue("imageAlt", event.target.value)
                    }
                    maxLength={300}
                    className={inputClass}
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          {fields.cta || fields.secondaryCta ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.cta ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor={`cta-label-${section.id}`}
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Main button text
                  </label>
                  <input
                    id={`cta-label-${section.id}`}
                    value={String(content.ctaLabel ?? "")}
                    onChange={(event) =>
                      setContentValue("ctaLabel", event.target.value)
                    }
                    maxLength={120}
                    className={inputClass}
                  />
                  <input
                    aria-label="Main button address"
                    value={String(content.ctaHref ?? "")}
                    onChange={(event) =>
                      setContentValue("ctaHref", event.target.value)
                    }
                    placeholder="/contact"
                    className={`${inputClass} mt-2`}
                  />
                </div>
              ) : null}
              {fields.secondaryCta ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor={`secondary-label-${section.id}`}
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Second button text
                  </label>
                  <input
                    id={`secondary-label-${section.id}`}
                    value={String(content.linkLabel ?? "")}
                    onChange={(event) =>
                      setContentValue("linkLabel", event.target.value)
                    }
                    maxLength={120}
                    className={inputClass}
                  />
                  <input
                    aria-label="Second button address"
                    value={String(content.linkHref ?? "")}
                    onChange={(event) =>
                      setContentValue("linkHref", event.target.value)
                    }
                    placeholder="/services"
                    className={`${inputClass} mt-2`}
                  />
                </div>
              ) : null}
            </div>
          ) : null}

          {fields.layout || fields.background ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {fields.layout ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor={`layout-${section.id}`}
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Layout
                  </label>
                  <select
                    id={`layout-${section.id}`}
                    value={String(section.settings?.layout ?? "default")}
                    onChange={(event) =>
                      onSave(
                        {
                          settings: {
                            ...section.settings,
                            layout: event.target.value,
                          },
                        },
                        "Saved.",
                      )
                    }
                    className={inputClass}
                  >
                    {LAYOUT_VARIANTS.map((variant) => (
                      <option key={variant.value} value={variant.value}>
                        {variant.label}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}
              {fields.background ? (
                <div className="space-y-1.5">
                  <label
                    htmlFor={`background-${section.id}`}
                    className="block text-[12.5px] font-semibold text-ink"
                  >
                    Background
                  </label>
                  <select
                    id={`background-${section.id}`}
                    value={String(section.settings?.background ?? "white")}
                    onChange={(event) =>
                      onSave(
                        {
                          settings: {
                            ...section.settings,
                            background: event.target.value,
                          },
                        },
                        "Saved.",
                      )
                    }
                    className={inputClass}
                  >
                    {BACKGROUND_VARIANTS.map((variant) => (
                      <option key={variant.value} value={variant.value}>
                        {variant.label}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}
            </div>
          ) : null}

          {fields.items ? (
            <div className="space-y-3">
              <p className="text-[12.5px] font-semibold text-ink">
                Items in this block
              </p>
              {items.length === 0 ? (
                <p className="text-[12.5px] text-brand-slate">
                  This block fills itself from your other lists, so there is
                  nothing to type here.
                </p>
              ) : (
                <ul className="space-y-3">
                  {items.map((item, index) => (
                    <li
                      key={index}
                      className="rounded-xl border border-brand-line p-3.5"
                    >
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input
                          aria-label={`Item ${index + 1} title`}
                          value={String(item.title ?? "")}
                          onChange={(event) =>
                            updateItem(index, "title", event.target.value)
                          }
                          placeholder="Title"
                          className={inputClass}
                        />
                        <input
                          aria-label={`Item ${index + 1} value`}
                          value={String(item.value ?? "")}
                          onChange={(event) =>
                            updateItem(index, "value", event.target.value)
                          }
                          placeholder="Number or short label"
                          className={inputClass}
                        />
                      </div>
                      <textarea
                        aria-label={`Item ${index + 1} description`}
                        value={String(item.description ?? "")}
                        onChange={(event) =>
                          updateItem(index, "description", event.target.value)
                        }
                        rows={2}
                        placeholder="Description"
                        className={`${textareaClass} mt-3`}
                      />
                      <div className="mt-3 flex justify-end">
                        <button
                          type="button"
                          onClick={() =>
                            setContent((current) => ({
                              ...current,
                              items: items.filter(
                                (_, itemIndex) => itemIndex !== index,
                              ),
                            }))
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-brand-line px-3 py-1.5 text-[12px] font-semibold text-brand-magenta transition-colors hover:border-brand-magenta/40"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-2 border-t border-brand-line pt-4">
            <button
              type="button"
              onClick={() =>
                onSave(
                  {
                    title,
                    subtitle,
                    content,
                  },
                  "Saved.",
                )
              }
              disabled={isSaving}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {isSaving ? "Saving…" : "Save this block"}
            </button>

            {confirmRemove ? (
              <>
                <span className="text-[12.5px] text-brand-slate">
                  Remove this block from the page?
                </span>
                <button
                  type="button"
                  onClick={onRemove}
                  className="inline-flex h-11 items-center rounded-full bg-brand-magenta px-4 text-[13px] font-semibold text-white"
                >
                  Yes, remove it
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRemove(false)}
                  className="inline-flex h-11 items-center rounded-full border border-brand-line bg-white px-4 text-[13px] font-semibold text-ink"
                >
                  Keep it
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmRemove(true)}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-brand-line bg-white px-4 text-[13px] font-semibold text-brand-magenta transition-colors hover:border-brand-magenta/40"
              >
                <Trash2 className="h-4 w-4" />
                Remove block
              </button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
