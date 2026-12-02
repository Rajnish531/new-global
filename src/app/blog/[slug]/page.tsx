import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getPost, posts } from "@/data/posts";
import { Reveal } from "@/components/site/Reveal";
import { CTABand } from "@/components/site/primitives";
import { JsonLd, absoluteUrl, breadcrumbLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const index = posts.findIndex((p) => p.slug === post.slug);
  const next = posts[(index + 1) % posts.length];
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.title },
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
              url: absoluteUrl(`/blog/${post.slug}`),
              datePublished: post.publishedAt,
              articleSection: post.category,
              author: {
                "@type": "Organization",
                name: post.author,
                url: absoluteUrl("/about"),
              },
              publisher: {
                "@type": "Organization",
                name: "Global Infosoft",
                url: absoluteUrl("/"),
              },
              mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
              keywords: post.category,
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
              <span className="text-white/70">{post.category}</span>
            </nav>

            <div className="max-w-3xl">
              <span className="rounded-full bg-brand-blue/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-cyan">
                {post.category}
              </span>
              <h1 className="gi-text-balance mt-6 font-display text-[30px] font-extrabold leading-[1.1] text-white sm:text-[40px] lg:text-[46px]">
                {post.title}
              </h1>
              <p className="gi-text-pretty mt-5 text-[16px] leading-relaxed text-white/60">
                {post.excerpt}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-[12.5px] text-white/45">
                <span>{post.author}</span>
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span>{post.date}</span>
                <span className="h-1 w-1 rounded-full bg-white/25" />
                <span>{post.readingTime}</span>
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
                  alt={post.title}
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
                  </section>
                </Reveal>
              ))}

              <Reveal>
                <div className="rounded-2xl border border-brand-line bg-brand-cloud p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
                    Written by
                  </p>
                  <p className="mt-2 font-display text-[16px] font-bold text-ink">
                    {post.author}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-brand-slate">
                    Global Infosoft is a software development and IT solutions
                    company building websites, custom software and business
                    management systems for organisations across the USA, UK,
                    Europe and the Middle East.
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
            </div>
          </div>
        </div>
      </article>

      <section className="bg-brand-cloud py-14">
        <div className="gi-container flex flex-col items-center justify-between gap-5 sm:flex-row">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink transition-colors hover:text-brand-blue"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            All articles
          </Link>
          <Link href={`/blog/${next.slug}`} className="group inline-flex items-center gap-3 text-right">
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
        </div>
      </section>

      <CTABand
        title="Turn an idea into a plan"
        description="If any of this raised a question about your own project, we are happy to talk it through — no pitch, just an engineering conversation."
      />
    </>
  );
}
