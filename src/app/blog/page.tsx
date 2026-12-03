import { getBlogIndex } from "@/lib/content";
import { BlogExplorer } from "@/components/site/BlogExplorer";
import { Reveal } from "@/components/site/Reveal";
import {
  CTABand,
  PageHero,
  SectionHeading,
} from "@/components/site/primitives";
import { JsonLd, itemListLd, pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog",
  description:
    "Practical writing from Global Infosoft on software development, ERP delivery, web performance, SEO and choosing a development partner.",
  path: "/blog",
});

export default async function BlogPage() {
  const { posts, categories, tags } = await getBlogIndex();
  const featured = posts.find((post) => post.featured) ?? posts[0];

  return (
    <>
      <JsonLd
        data={
          [
          itemListLd(
          posts.map((post) => ({
            name: post.title,
            url: `/blog/${post.slug}`,
          })),
          "Global Infosoft articles"
        ),
          breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "Blog" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Blog"
        title="Notes from the work, written without the marketing"
        description="We write about the decisions, trade-offs and mistakes that rarely appear in a case study — the things that actually determine whether a project succeeds."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container">
          <BlogExplorer
            posts={posts}
            categories={categories.map((category) => ({
              slug: category.slug,
              name: category.name,
            }))}
            tags={tags}
            featuredSlug={featured.slug}
          />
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
