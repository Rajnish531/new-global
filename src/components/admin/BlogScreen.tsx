"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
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

type BodySection = { heading: string; paragraphs: string[] };

type Post = {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  categorySlug: string | null;
  authorSlug: string | null;
  tags: string[];
  image: string | null;
  imageAlt: string | null;
  featured: boolean;
  readingTime: string | null;
  body: BodySection[];
  status: string;
  publishedAt: string | null;
  scheduledAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  focusKeyword: string | null;
};

type Category = { slug: string; name: string };
type Author = { slug: string; name: string };

const STATUS_OPTIONS = [
  { value: "draft", label: "Draft" },
  { value: "published", label: "Published" },
  { value: "scheduled", label: "Scheduled" },
  { value: "archived", label: "Archived" },
];

export function BlogScreen() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");

  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    categorySlug: "",
    authorSlug: "",
    tags: "",
    image: "",
    imageAlt: "",
    readingTime: "",
    seoTitle: "",
    seoDescription: "",
    focusKeyword: "",
    featured: false,
    status: "draft",
    scheduledAt: "",
  });
  const [sections, setSections] = useState<BodySection[]>([
    { heading: "", paragraphs: [""] },
  ]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    const result = await adminFetch<{
      posts: Post[];
      categories: Category[];
      authors: Author[];
    }>("/api/admin/posts");
    if (!result.ok) {
      setError(result.message ?? "We could not load the articles.");
      setLoading(false);
      return;
    }
    setPosts(result.data?.posts ?? []);
    setCategories(result.data?.categories ?? []);
    setAuthors(result.data?.authors ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(
    () => (filter === "all" ? posts : posts.filter((post) => post.status === filter)),
    [posts, filter],
  );

  function resetForm() {
    setForm({
      title: "",
      slug: "",
      excerpt: "",
      categorySlug: categories[0]?.slug ?? "",
      authorSlug: authors[0]?.slug ?? "",
      tags: "",
      image: "",
      imageAlt: "",
      readingTime: "",
      seoTitle: "",
      seoDescription: "",
      focusKeyword: "",
      featured: false,
      status: "draft",
      scheduledAt: "",
    });
    setSections([{ heading: "", paragraphs: [""] }]);
    setFormError(null);
  }

  function startCreate() {
    setCreating(true);
    setEditingId(null);
    resetForm();
  }

  function startEdit(post: Post) {
    setCreating(false);
    setEditingId(post.id);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt ?? "",
      categorySlug: post.categorySlug ?? "",
      authorSlug: post.authorSlug ?? "",
      tags: (post.tags ?? []).join(", "),
      image: post.image ?? "",
      imageAlt: post.imageAlt ?? "",
      readingTime: post.readingTime ?? "",
      seoTitle: post.seoTitle ?? "",
      seoDescription: post.seoDescription ?? "",
      focusKeyword: post.focusKeyword ?? "",
      featured: post.featured,
      status: post.status,
      scheduledAt: post.scheduledAt
        ? new Date(post.scheduledAt).toISOString().slice(0, 16)
        : "",
    });
    setSections(
      post.body?.length
        ? post.body
        : [{ heading: "", paragraphs: [""] }],
    );
    setFormError(null);
  }

  function closeForm() {
    setCreating(false);
    setEditingId(null);
    setFormError(null);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setFormError(null);

    const payload = {
      title: form.title,
      slug: form.slug || form.title,
      excerpt: form.excerpt,
      categorySlug: form.categorySlug,
      authorSlug: form.authorSlug,
      tags: form.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      image: form.image,
      imageAlt: form.imageAlt,
      readingTime: form.readingTime,
      seoTitle: form.seoTitle,
      seoDescription: form.seoDescription,
      focusKeyword: form.focusKeyword,
      featured: form.featured,
      status: form.status,
      scheduledAt: form.scheduledAt
        ? new Date(form.scheduledAt).toISOString()
        : undefined,
      body: sections.filter(
        (section) =>
          section.heading.trim() ||
          section.paragraphs.some((paragraph) => paragraph.trim()),
      ),
    };

    const result = editingId
      ? await adminFetch(`/api/admin/posts/${editingId}`, {
          method: "PATCH",
          json: payload,
        })
      : await adminFetch("/api/admin/posts", { method: "POST", json: payload });

    setSaving(false);

    if (!result.ok) {
      setFormError(result.message ?? "The article could not be saved.");
      return;
    }

    setNotice(editingId ? "Saved." : "The article was created as a draft.");
    closeForm();
    void load();
  }

  async function remove(post: Post) {
    const result = await adminFetch(`/api/admin/posts/${post.id}`, {
      method: "DELETE",
    });
    if (!result.ok) {
      setError(result.message ?? "That article could not be removed.");
      setConfirmId(null);
      return;
    }
    setNotice("The article was removed.");
    setConfirmId(null);
    void load();
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Blog"
        description="Write, schedule and publish articles. Only published articles appear on the public blog."
        actions={
          <button
            type="button"
            onClick={startCreate}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Write an article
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

      {creating || editingId ? (
        <AdminCard
          title={creating ? "Write a new article" : "Edit this article"}
          actions={
            <button
              type="button"
              onClick={closeForm}
              className="text-[12.5px] font-semibold text-brand-slate hover:text-ink"
            >
              Close
            </button>
          }
        >
          <form onSubmit={save} className="space-y-5 p-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="post-title"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Title
                </label>
                <input
                  id="post-title"
                  value={form.title}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, title: event.target.value }))
                  }
                  required
                  maxLength={240}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="post-slug"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Page address
                </label>
                <input
                  id="post-slug"
                  value={form.slug}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, slug: event.target.value }))
                  }
                  maxLength={180}
                  placeholder="leave blank to use the title"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="post-excerpt"
                className="block text-[12.5px] font-semibold text-ink"
              >
                Summary
              </label>
              <textarea
                id="post-excerpt"
                value={form.excerpt}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    excerpt: event.target.value,
                  }))
                }
                rows={3}
                maxLength={1000}
                className={textareaClass}
              />
              <p className="text-[11.5px] text-brand-slate">
                Shown on the blog listing and in search results.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="post-category"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Category
                </label>
                <select
                  id="post-category"
                  value={form.categorySlug}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      categorySlug: event.target.value,
                    }))
                  }
                  className={inputClass}
                >
                  <option value="">No category</option>
                  {categories.map((category) => (
                    <option key={category.slug} value={category.slug}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="post-author"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Author
                </label>
                <select
                  id="post-author"
                  value={form.authorSlug}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      authorSlug: event.target.value,
                    }))
                  }
                  className={inputClass}
                >
                  <option value="">No author</option>
                  {authors.map((author) => (
                    <option key={author.slug} value={author.slug}>
                      {author.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="post-tags"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Tags
                </label>
                <input
                  id="post-tags"
                  value={form.tags}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, tags: event.target.value }))
                  }
                  placeholder="erp, retail"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="post-image"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Cover image address
                </label>
                <input
                  id="post-image"
                  value={form.image}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, image: event.target.value }))
                  }
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="post-image-alt"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Cover image description
                </label>
                <input
                  id="post-image-alt"
                  value={form.imageAlt}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      imageAlt: event.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-[12.5px] font-semibold text-ink">The article</p>
                <button
                  type="button"
                  onClick={() =>
                    setSections((current) => [
                      ...current,
                      { heading: "", paragraphs: [""] },
                    ])
                  }
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand-line px-3 text-[12px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add a section
                </button>
              </div>

              <ul className="space-y-4">
                {sections.map((section, index) => (
                  <li
                    key={index}
                    className="rounded-xl border border-brand-line p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <input
                        aria-label={`Section ${index + 1} heading`}
                        value={section.heading}
                        onChange={(event) =>
                          setSections((current) =>
                            current.map((item, itemIndex) =>
                              itemIndex === index
                                ? { ...item, heading: event.target.value }
                                : item,
                            ),
                          )
                        }
                        placeholder="Section heading (optional)"
                        className={inputClass}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setSections((current) =>
                            current.filter((_, itemIndex) => itemIndex !== index),
                          )
                        }
                        aria-label={`Remove section ${index + 1}`}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-line text-brand-magenta transition-colors hover:border-brand-magenta/40"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <ul className="mt-3 space-y-2">
                      {section.paragraphs.map((paragraph, paragraphIndex) => (
                        <li key={paragraphIndex}>
                          <textarea
                            aria-label={`Paragraph ${paragraphIndex + 1}`}
                            value={paragraph}
                            onChange={(event) =>
                              setSections((current) =>
                                current.map((item, itemIndex) =>
                                  itemIndex === index
                                    ? {
                                        ...item,
                                        paragraphs: item.paragraphs.map(
                                          (line, lineIndex) =>
                                            lineIndex === paragraphIndex
                                              ? event.target.value
                                              : line,
                                        ),
                                      }
                                    : item,
                                ),
                              )
                            }
                            rows={4}
                            placeholder="Write the paragraph. Leave a blank line between paragraphs."
                            className={textareaClass}
                          />
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() =>
                        setSections((current) =>
                          current.map((item, itemIndex) =>
                            itemIndex === index
                              ? {
                                  ...item,
                                  paragraphs: [...item.paragraphs, ""],
                                }
                              : item,
                          ),
                        )
                      }
                      className="mt-2 text-[12px] font-semibold text-brand-blue hover:underline"
                    >
                      Add a paragraph
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="post-status"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Status
                </label>
                <select
                  id="post-status"
                  value={form.status}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      status: event.target.value,
                    }))
                  }
                  className={inputClass}
                >
                  {STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="post-scheduled"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Publish at
                </label>
                <input
                  id="post-scheduled"
                  type="datetime-local"
                  value={form.scheduledAt}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      scheduledAt: event.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="post-reading-time"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Reading time
                </label>
                <input
                  id="post-reading-time"
                  value={form.readingTime}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      readingTime: event.target.value,
                    }))
                  }
                  placeholder="6 min read"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="post-seo-title"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Title in search results
                </label>
                <input
                  id="post-seo-title"
                  value={form.seoTitle}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      seoTitle: event.target.value,
                    }))
                  }
                  maxLength={200}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="post-seo-description"
                  className="block text-[12.5px] font-semibold text-ink"
                >
                  Description in search results
                </label>
                <textarea
                  id="post-seo-description"
                  value={form.seoDescription}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      seoDescription: event.target.value,
                    }))
                  }
                  rows={3}
                  maxLength={500}
                  className={textareaClass}
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    featured: event.target.checked,
                  }))
                }
                className="mt-0.5 h-4 w-4 rounded border-brand-line"
              />
              <span className="text-[12.5px] text-ink">
                Feature this article on the blog page and the homepage
              </span>
            </label>

            {formError ? (
              <p className="rounded-xl border border-brand-magenta/30 bg-brand-magenta/[0.04] px-4 py-3 text-[13px] text-ink">
                {formError}
              </p>
            ) : null}

            <div className="flex flex-wrap gap-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                {saving ? "Saving…" : editingId ? "Save changes" : "Create draft"}
              </button>
              <button
                type="button"
                onClick={closeForm}
                className="inline-flex h-11 items-center rounded-full border border-brand-line bg-white px-5 text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
              >
                Cancel
              </button>
            </div>
          </form>
        </AdminCard>
      ) : null}

      <AdminCard>
        <div className="flex flex-wrap gap-2 border-b border-brand-line p-4">
          {["all", "draft", "published", "scheduled", "archived"].map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              className={`inline-flex h-10 items-center rounded-full border px-4 text-[12.5px] font-semibold capitalize transition-colors ${
                filter === option
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-brand-line bg-white text-ink hover:border-brand-blue/40"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="space-y-2 p-5">
            {[0, 1, 2].map((index) => (
              <div key={index} className="h-14 animate-pulse rounded-xl bg-brand-cloud" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <AdminEmptyState
            title="No articles here"
            description="Write your first article, or choose a different status above."
            action={
              <button
                type="button"
                onClick={startCreate}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-blue px-5 text-[13.5px] font-semibold text-white"
              >
                <Plus className="h-4 w-4" />
                Write an article
              </button>
            }
          />
        ) : (
          <ul className="divide-y divide-brand-line">
            {filtered.map((post) => (
              <li
                key={post.id}
                className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-ink">
                    {post.title}
                  </p>
                  <p className="truncate text-[12.5px] text-brand-slate">
                    /blog/{post.slug}
                    {post.publishedAt
                      ? ` · published ${formatDateTime(post.publishedAt)}`
                      : ""}
                    {post.scheduledAt && post.status === "scheduled"
                      ? ` · scheduled for ${formatDateTime(post.scheduledAt)}`
                      : ""}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <StatusPill
                    label={post.status}
                    tone={
                      post.status === "published"
                        ? "positive"
                        : post.status === "draft"
                          ? "neutral"
                          : "info"
                    }
                  />
                  <button
                    type="button"
                    onClick={() => startEdit(post)}
                    className="inline-flex h-10 items-center rounded-full border border-brand-line px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40"
                  >
                    Edit
                  </button>
                  {confirmId === post.id ? (
                    <>
                      <button
                        type="button"
                        onClick={() => void remove(post)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-magenta px-4 text-[12.5px] font-semibold text-white"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className="inline-flex h-10 items-center rounded-full border border-brand-line bg-white px-4 text-[12.5px] font-semibold text-ink"
                      >
                        Keep
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmId(post.id)}
                      aria-label={`Remove ${post.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-line text-brand-magenta transition-colors hover:border-brand-magenta/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </AdminCard>
    </div>
  );
}
