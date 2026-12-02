import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { posts } from "@/data/posts";
import { Reveal } from "@/components/site/Reveal";
import {
  CTABand,
  PageHero,
  SectionHeading,
} from "@/components/site/primitives";
import { JsonLd, itemListLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Practical writing from Global Infosoft on software development, ERP delivery, web performance, SEO and choosing a development partner.",
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <JsonLd
        data={itemListLd(
          posts.map((post) => ({
            name: post.title,
            url: `/blog/${post.slug}`,
          })),
          "Global Infosoft articles"
        )}
      />
      <PageHero
        eyebrow="Blog"
        title="Notes from the work, written without the marketing"
        description="We write about the decisions, trade-offs and mistakes that rarely appear in a case study — the things that actually determine whether a project succeeds."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[22px] border border-brand-line transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_34px_70px_-44px_rgba(8,11,16,0.5)] lg:grid-cols-2"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  width={1400}
                  height={900}
                  className="h-[280px] w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06] lg:h-full"
                />
              </div>
              <div className="bg-brand-cloud p-8 lg:p-12">
                <div className="flex items-center gap-3 text-[11.5px] font-semibold uppercase tracking-[0.16em]">
                  <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-brand-blue">
                    {featured.category}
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
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink transition-colors group-hover:text-brand-blue">
                  Read the article
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.07}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-brand-line bg-white transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_28px_56px_-40px_rgba(8,11,16,0.45)]"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={1200}
                      height={800}
                      className="h-[210px] w-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em]">
                      <span className="text-brand-blue">{post.category}</span>
                      <span className="text-brand-slate">{post.date}</span>
                    </div>
                    <h3 className="mt-3 font-display text-[17.5px] font-bold leading-snug text-ink transition-colors group-hover:text-brand-blue">
                      {post.title}
                    </h3>
                    <p className="gi-text-pretty mt-2.5 flex-1 text-[13.5px] leading-relaxed text-brand-slate">
                      {post.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink/60 transition-colors group-hover:text-brand-blue">
                      Read article
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-cloud py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Editorial approach"
              title="What we write, and what we deliberately do not"
              description="Our articles come from delivery experience. If we have not done the work ourselves, we do not write about it."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "From real engagements",
                text: "Every article starts from something we built, broke, fixed or decided not to build.",
              },
              {
                title: "Specific and honest",
                text: "We include the trade-offs and the parts that did not go to plan, because that is the useful information.",
              },
              {
                title: "No sales framing",
                text: "We do not write articles as thinly veiled pitches. If a topic is not useful on its own, we skip it.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-brand-line bg-white p-7">
                  <h3 className="font-display text-[16.5px] font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Have a project in mind?"
        description="Reading is a good start, but the fastest way to a reliable answer is a conversation about your specific situation."
      />
    </>
  );
}
