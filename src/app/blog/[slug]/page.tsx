import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  RefreshCw,
} from "lucide-react";
import { getBlogCategories, getPost, getPostBundle, getPosts } from "@/lib/content";
import { Reveal } from "@/components/site/Reveal";
import { CTABand } from "@/components/site/primitives";
import { JsonLd, absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

/** Formats an ISO date as e.g. "18 November 2026". */
function formatDate(value: string) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [bundle, allCategories] = await Promise.all([
    getPostBundle(slug),
    getBlogCategories(),
  ]);
  if (!bundle) notFound();
  const { post, next, related, categoryName } = bundle;
  const nameForCategory = (value: string) =>
    allCategories.find((category) => category.slug === value)?.name ?? value;
  const canonical = absoluteUrl(`/blog/${post.slug}`);
  const shareUrl = encodeURIComponent(canonical);
  const shareTitle = encodeURIComponent(post.title);
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: categoryName },
  ];

  return (
    <>
      <article>
        <JsonLd
          data={[
            breadcrumbLd(breadcrumbs),
            {
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              headline: post.title,
              description: post.excerpt,
              image: post.image,
              url: canonical,
              datePublished: post.publishedAt,
              dateModified: post.updatedAt ?? post.publishedAt,
              articleSection: categoryName,
              wordCount: post.body.reduce(
                (total, section) =>
                  total +
                  section.paragraphs.join(" ").split(/\s+/).length,
                0,
              ),
              author: {
                "@type": "Organization",
                name: post.author.name,
                url: absoluteUrl("/about"),
              },
              publisher: {
                "@type": "Organization",
                name: "Global Infosoft",
                url: absoluteUrl("/"),
                logo: {
                  "@type": "ImageObject",
                  url: absoluteUrl("/brand/global-infosoft-logo.jpg"),
                },
              },
              mainEntityOfPage: canonical,
              keywords: post.tags.join(", "),
            },
          ]}
        />
        <header className="relative overflow-hidden bg-ink">
          <div className="absolute inset-0 gi-grid-lines opacity-70" />
          <div
            className="pointer-events-none absolute -right-32 -top-24 h-[460px] w-[460px] rounded-full opacity-30 blur-[130px]"
            style={{
              background: "radial-gradient(circle, #087CEB 0%, transparent 70%)",
            }}
          />
          <div className="gi-container relative py-16 lg:py-20">
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-[12.5px] text-white/40"
            >
              <Link href="/" className="transition-colors hover:text-brand-cyan">
                Home
              </Link>
              <span className="text-white/20">/</span>
              <Link href="/blog" className="transition-colors hover:text-brand-cyan">
                Blog
              </Link>
              <span className="text-white/20">/</span>
              <span className="text-white/70">{categoryName}</span>
            </nav>

            <div className="max-w-3xl">
              <span className="rounded-full bg-brand-blue/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-cyan">
                {categoryName}
              </span>
              <h1 className="gi-text-balance mt-6 font-display text-[30px] font-extrabold leading-[1.1] text-white sm:text-[40px] lg:text-[46px]">
                {post.title}
              </h1>
              <p className="gi-text-pretty mt-5 text-[16px] leading-relaxed text-white/60">
                {post.excerpt}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-[12.5px] text-white/45">
                <span className="text-white/80">{post.author.name}</span>
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5" />
                  <time dateTime={post.publishedAt}>Published {post.date}</time>
                </span>
                {post.updatedAt ? (
                  <>
                    <span className="h-1 w-1 rounded-full bg-white/25" />
                    <span className="inline-flex items-center gap-1.5">
                      <RefreshCw className="h-3.5 w-3.5" />
                      <time dateTime={post.updatedAt}>Updated {formatDate(post.updatedAt)}</time>
                    </span>
                  </>
                ) : null}
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime}
                </span>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-white py-16 lg:py-20">
          <div className="gi-container">
            <Reveal>
              <div className="overflow-hidden rounded-[22px]">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={1600}
                  height={900}
                  className="h-[280px] w-full object-cover sm:h-[420px]"
                />
              </div>
            </Reveal>

            <div className="mx-auto mt-14 max-w-[720px]">
              {post.body.map((section, i) => (
                <Reveal key={section.heading} delay={i * 0.05}>
                  <section className="mb-12">
                    <h2 className="font-display text-[21px] font-extrabold leading-snug text-ink sm:text-[24px]">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph.slice(0, 40)}
                          className="gi-text-pretty text-[16px] leading-[1.75] text-brand-slate"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    {section.links?.length ? (
                      <ul className="mt-5 space-y-2">
                        {section.links.map((link) => (
                          <li key={link.href}>
                            {link.external ? (
                              <a
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-blue underline underline-offset-4 transition-colors hover:text-brand-cyan"
                              >
                                {link.label}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                                <span className="sr-only">(opens in a new tab)</span>
                              </a>
                            ) : (
                              <Link
                                href={link.href}
                                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-blue underline underline-offset-4 transition-colors hover:text-brand-cyan"
                              >
                                {link.label}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                </Reveal>
              ))}

              {post.references?.length ? (
                <Reveal>
                  <section className="mb-12 rounded-2xl border border-brand-line bg-brand-cloud p-6">
                    <h2 className="font-display text-[17px] font-extrabold text-ink">
                      References and further reading
                    </h2>
                    <ul className="mt-4 space-y-2">
                      {post.references.map((reference) => (
                        <li key={reference.href}>
                          <a
                            href={reference.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-start gap-2 text-[14px] leading-relaxed text-brand-slate transition-colors hover:text-brand-blue"
                          >
                            <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-blue/70" />
                            <span>
                              {reference.label}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </section>
                </Reveal>
              ) : null}

              <Reveal>
                <div className="flex flex-wrap gap-2 border-t border-brand-line pt-8">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-brand-line bg-brand-cloud px-3 py-1.5 text-[12.5px] font-medium text-brand-slate"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-8 rounded-2xl border border-brand-line bg-brand-cloud p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                    Written by
                  </p>
                  <div className="mt-3 flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[15px] font-bold text-brand-cyan">
                      {post.author.initials}
                    </span>
                    <div>
                      <p className="font-display text-[16px] font-bold text-ink">
                        {post.author.name}
                      </p>
                      <p className="mt-0.5 text-[12.5px] font-medium uppercase tracking-[0.12em] text-brand-slate">
                        {post.author.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-[13.5px] leading-relaxed text-brand-slate">
                    {post.author.bio}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-2 text-[13.5px] font-semibold text-ink transition-colors hover:text-brand-blue"
                  >
                    Talk to us about a project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-brand-line p-7 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[13.5px] font-semibold text-ink">
                    Share this article
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-brand-line bg-white px-4 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-brand-line bg-white px-4 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
                    >
                      X
                    </a>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-brand-line bg-white px-4 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
                    >
                      Facebook
                    </a>
                    <a
                      href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-brand-line bg-white px-4 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:border-brand-blue/40 hover:text-brand-blue"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </article>

      {related.length ? (
        <section className="bg-brand-cloud py-16 lg:py-20">
          <div className="gi-container">
            <h2 className="font-display text-[22px] font-extrabold text-ink sm:text-[26px]">
              Related reading
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-brand-line bg-white transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_28px_56px_-40px_rgba(8,11,16,0.45)]"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      width={1200}
                      height={800}
                      className="h-[180px] w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-blue">
                      {nameForCategory(item.category)}
                    </span>
                    <h3 className="mt-2.5 font-display text-[16.5px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-blue">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-brand-slate">
                      {item.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink/60 transition-colors group-hover:text-brand-blue">
                      Read article
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-white py-16">
        <div className="gi-container flex flex-col items-center justify-between gap-5 sm:flex-row">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-brand-blue"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            All articles
          </Link>
          {next ? (
            <Link
              href={`/blog/${next.slug}`}
              className="group inline-flex items-center gap-3 text-right"
            >
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-slate">
                  Read next
                </span>
                <span className="mt-1 block font-display text-[15.5px] font-bold text-ink transition-colors group-hover:text-brand-blue">
                  {next.title}
                </span>
              </span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 text-ink transition-colors group-hover:border-brand-blue group-hover:text-brand-blue">
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          ) : null}
        </div>
      </section>

      <CTABand
        title="Turn an idea into a plan"
        description="If any of this raised a question about your own project, we are happy to talk it through — no pitch, just an engineering conversation."
      />
    </>
  );
}
