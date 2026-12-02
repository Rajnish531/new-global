"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import type { Post } from "@/data/posts";

type Props = {
  posts: Post[];
  categories: { slug: string; name: string }[];
  tags: string[];
  featuredSlug?: string;
};

export function BlogExplorer({ posts, categories, tags, featuredSlug }: Props) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [tag, setTag] = useState("all");

  const categoryName = (slug: string) => {
    const match = categories.find((item) => item.slug === slug);
    return match ? match.name : slug;
  };

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return [...posts]
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      )
      .filter((post) => {
        if (category !== "all" && post.category !== category) return false;
        if (tag !== "all" && !post.tags.includes(tag)) return false;
        if (!term) return true;
        return (
          post.title.toLowerCase().includes(term) ||
          post.excerpt.toLowerCase().includes(term) ||
          post.tags.some((postTag) => postTag.toLowerCase().includes(term)) ||
          post.body.some((section) =>
            section.paragraphs.some((paragraph) =>
              paragraph.toLowerCase().includes(term),
            ),
          )
        );
      });
  }, [posts, query, category, tag]);

  const featured =
    filtered.find((post) => post.slug === featuredSlug) ?? filtered[0];
  const rest = filtered.filter((post) => post.slug !== featured?.slug);
  const hasFilters = query !== "" || category !== "all" || tag !== "all";

  return (
    <div>
      <div className="rounded-2xl border border-brand-line bg-brand-cloud p-5 sm:p-6">
        <div className="relative">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-slate"
            aria-hidden
          />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search articles by title, topic or keyword"
            className="w-full rounded-xl border border-brand-line bg-white py-3 pl-11 pr-4 text-[14px] text-ink outline-none transition-colors placeholder:text-brand-slate/60 focus:border-brand-blue/60"
          />
        </div>

        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-slate">
              Category
            </span>
            {[{ slug: "all", name: "All" }, ...categories].map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setCategory(item.slug)}
                aria-pressed={category === item.slug}
                className={`rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                  category === item.slug
                    ? "border-brand-blue bg-brand-blue text-white"
                    : "border-brand-line bg-white text-ink/75 hover:border-brand-blue/40 hover:text-brand-blue"
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-slate">
              Tag
            </span>
            <button
              type="button"
              onClick={() => setTag("all")}
              aria-pressed={tag === "all"}
              className={`rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                tag === "all"
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-brand-line bg-white text-ink/75 hover:border-brand-blue/40 hover:text-brand-blue"
              }`}
            >
              All
            </button>
            {tags.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTag(item)}
                aria-pressed={tag === item}
                className={`rounded-full border px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                  tag === item
                    ? "border-brand-blue bg-brand-blue text-white"
                    : "border-brand-line bg-white text-ink/75 hover:border-brand-blue/40 hover:text-brand-blue"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-line pt-4">
          <p className="text-[13px] text-brand-slate" role="status">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
            {hasFilters ? " match your filters" : " published"}
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("all");
                setTag("all");
              }}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-blue transition-colors hover:text-brand-cyan"
            >
              <X className="h-3.5 w-3.5" />
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-brand-line bg-brand-cloud p-12 text-center">
          <p className="font-display text-[18px] font-bold text-ink">
            Nothing matches that yet
          </p>
          <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-brand-slate">
            Try a different keyword, or clear the filters to see everything we
            have published.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
              setTag("all");
            }}
            className="mt-5 rounded-full bg-brand-blue px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-brand-cyan"
          >
            Show all articles
          </button>
        </div>
      ) : null}

      {featured ? (
        <Link
          href={`/blog/${featured.slug}`}
          className="group mt-10 grid overflow-hidden rounded-[22px] border border-brand-line transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_34px_70px_-44px_rgba(8,11,16,0.5)] lg:grid-cols-2"
        >
          <div className="relative overflow-hidden">
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              width={1400}
              height={900}
              className="h-[280px] w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06] lg:h-full"
            />
            <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-ink/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
              {featured.featured ? "Featured" : "Latest"}
            </span>
          </div>
          <div className="bg-brand-cloud p-8 lg:p-12">
            <div className="flex flex-wrap items-center gap-3 text-[11.5px] font-semibold uppercase tracking-[0.16em]">
              <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-brand-blue">
                {categoryName(featured.category)}
              </span>
              <span className="text-brand-slate">{featured.date}</span>
              <span className="text-brand-slate">· {featured.readingTime}</span>
            </div>
            <h2 className="gi-text-balance mt-5 font-display text-[24px] font-extrabold leading-tight text-ink sm:text-[30px]">
              {featured.title}
            </h2>
            <p className="gi-text-pretty mt-4 text-[15px] leading-relaxed text-brand-slate">
              {featured.excerpt}
            </p>
            <p className="mt-4 text-[12.5px] text-brand-slate">
              By {featured.author.name}
            </p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink transition-colors group-hover:text-brand-blue">
              Read the article
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      ) : null}

      {rest.length ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-brand-line bg-white transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_28px_56px_-40px_rgba(8,11,16,0.45)]"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={1200}
                  height={800}
                  className="h-[210px] w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                  <span className="text-brand-blue">{categoryName(post.category)}</span>
                  <span className="text-brand-slate">{post.date}</span>
                </div>
                <h3 className="mt-3 font-display text-[17.5px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-blue">
                  {post.title}
                </h3>
                <p className="gi-text-pretty mt-2.5 flex-1 text-[13.5px] leading-relaxed text-brand-slate">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((postTag) => (
                    <span
                      key={postTag}
                      className="rounded-md bg-brand-cloud px-2 py-1 text-[11px] font-medium text-brand-slate"
                    >
                      {postTag}
                    </span>
                  ))}
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink/60 transition-colors group-hover:text-brand-blue">
                  Read article
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
