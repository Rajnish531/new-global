import Image from "next/image";
import { Globe2, Users2, ShieldCheck, Rocket, CircleCheck } from "lucide-react";
import {
  differentiators,
  qualityPractices,
  securityPractices,
  supportTiers,
  teamRoles,
  values,
} from "@/data/company";
import { Reveal } from "@/components/site/Reveal";
import {
  CTABand,
  PageHero,
  SectionHeading,
} from "@/components/site/primitives";
import { JsonLd, pageMetadata, breadcrumbLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Global Infosoft is an international software development and IT solutions company building websites, custom software, ERP and CRM systems for growing organisations.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
            { label: "Home", href: "/" },
            { label: "About Us" },
          ])}
      />
      <PageHero
        eyebrow="About us"
        title="Engineering partners for organisations going places"
        description="Global Infosoft is a software development and IT solutions company. We build the websites, custom applications and business management systems that ambitious organisations run on — and we stay to support them afterwards."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                tone="light"
                eyebrow="Our story"
                title="Built to close the gap between ambition and execution"
                description="The pattern we kept meeting was the same: growing companies with serious operational complexity, held back by technology that was never shaped for how they work. So we built the company to close that gap."
              />
              <div className="gi-text-pretty mt-6 space-y-4 text-[15.5px] leading-relaxed text-brand-slate">
                <p>
                  We started with a small team of engineers and designers who
                  had spent years inside operations rather than only beside
                  them. That background shaped everything: an insistence on
                  understanding the process before designing the screen, and a
                  belief that documentation, security and handover are part of
                  the product rather than an afterthought.
                </p>
                <p>
                  Today we work with hotels, retailers, travel businesses,
                  enterprises and growing teams. Most of our engagements are
                  delivered remotely from India, with client teams in several
                  time zones. The work spans corporate websites, custom
                  applications, ERP and CRM platforms, cloud infrastructure and
                  ongoing technical support.
                </p>
                <p>
                  What has not changed is the standard we hold ourselves to: a
                  system should remove work, not relocate it. If it does not,
                  we would rather change the design.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[22px]">
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80"
                alt="Global Infosoft team working together in an office"
                width={1400}
                height={933}
                className="h-[340px] w-full object-cover sm:h-[460px]"
              />
            </div>
            <div className="mt-6 grid gap-4">
              {[
                {
                  title: "One team, start to finish",
                  text: "Strategy, design, engineering and delivery sit together, so there is no handover between a promise made and a promise delivered.",
                },
                {
                  title: "The people you meet do the work",
                  text: "The engineers in your kick-off call are the engineers writing the code. Nobody is promoted onto your project after the sales conversation.",
                },
                {
                  title: "Documented and handed over",
                  text: "Source code, infrastructure access and documentation transfer to you at the end of every project.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-brand-line bg-brand-cloud p-5"
                >
                  <p className="font-display text-[14.5px] font-bold text-ink">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-brand-slate">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
        <div className="absolute inset-0 gi-grid-lines opacity-70" />
        <div className="gi-container relative">
          <Reveal>
            <SectionHeading
              eyebrow="What we believe"
              title="Four principles that shape every engagement"
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.07}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.06] text-brand-cyan">
                    <value.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-[16.5px] font-bold text-white">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/55">
                    {value.text}
                  </p>
                </div>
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
              eyebrow="How we operate"
              title="The differences clients notice"
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-2xl border border-brand-line bg-white p-7">
                  <p className="font-display text-[12px] font-extrabold tracking-[0.14em] text-brand-blue/70">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-[16.5px] font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container grid gap-10 lg:grid-cols-3">
          {[
            {
              icon: Globe2,
              title: "Built for remote collaboration",
              text: "Based in Jamshedpur, India, working with client teams across time zones. Calls, written updates and documentation are structured so someone who was not in the room can pick it up.",
            },
            {
              icon: Users2,
              title: "Small, accountable teams",
              text: "You work directly with the people doing the work. The team on a project stays on it, so the context that makes a system work is not lost between phases.",
            },
            {
              icon: ShieldCheck,
              title: "Confidentiality as standard",
              text: "We work under NDA before discovery on most engagements, and we are comfortable covering your commercial terms as well as yours.",
            },
            {
              icon: Rocket,
              title: "Left independent",
              text: "We hand over source code, infrastructure access and documentation at the end of every project. Being able to leave is part of the value we provide.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={(i % 3) * 0.07}>
              <div className="h-full rounded-2xl border border-brand-line p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-brand-cyan">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-[16.5px] font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="How the team is structured"
              title="Who does what, and what you can hold us to"
              description="We do not publish individual names without a reason to. What we do publish is the structure of the team and the commitment attached to each part of it — because that is what actually determines how a project runs."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {teamRoles.map((role, i) => (
              <Reveal key={role.role} delay={(i % 3) * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-brand-line bg-white p-7">
                  <h3 className="font-display text-[16.5px] font-bold leading-snug text-ink">
                    {role.role}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-brand-slate">
                    {role.responsibility}
                  </p>
                  <p className="mt-5 border-t border-brand-line pt-4 text-[13px] leading-relaxed text-ink/75">
                    <span className="font-semibold text-brand-blue">
                      Our commitment:
                    </span>{" "}
                    {role.commitment}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
        <div className="absolute inset-0 gi-grid-lines opacity-70" />
        <div className="gi-container relative">
          <Reveal>
            <SectionHeading
              eyebrow="Quality assurance"
              title="How we make sure it works before you find out"
              description="Quality is a set of habits in the pipeline, not a phase that happens the week before launch. These are the practices we apply on every project."
            />
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] md:grid-cols-2 lg:grid-cols-3">
            {qualityPractices.map((practice, i) => (
              <Reveal key={practice.title} delay={(i % 3) * 0.07}>
                <div className="h-full bg-navy p-7 transition-colors duration-400 hover:bg-navy-soft">
                  <span className="font-display text-[12px] font-extrabold tracking-[0.14em] text-brand-cyan">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[17px] font-bold leading-snug text-white">
                    {practice.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-white/55">
                    {practice.description}
                  </p>
                </div>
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
              eyebrow="Security & data protection"
              title="How we protect your systems and your data"
              description="A defined security baseline applied to every engagement, whether it is a marketing site or an operational platform holding live data."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {securityPractices.map((practice, i) => (
              <Reveal key={practice.title} delay={(i % 3) * 0.07}>
                <div className="h-full rounded-2xl border border-brand-line bg-white p-7">
                  <h3 className="font-display text-[16.5px] font-bold leading-snug text-ink">
                    {practice.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-brand-slate">
                    {practice.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-24">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow="Support & maintenance"
              title="Three ways to work with us after launch"
              description="You are not locked into anything. Support is included for the first month, optional as a retainer, and skippable entirely if you would rather run it yourself."
              align="center"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {supportTiers.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 0.07}>
                <div className="flex h-full flex-col rounded-2xl border border-brand-line bg-brand-cloud/60 p-7">
                  <h3 className="font-display text-[17px] font-bold text-ink">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-blue">
                    {tier.window}
                  </p>
                  <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-brand-slate">
                    {tier.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-brand-line pt-5">
                    {tier.includes.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[13px] leading-snug text-ink/80"
                      >
                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title="Let's talk about your organisation"
        description="A 45-minute discovery call is usually enough for both of us to know whether we are the right fit. No obligation, no slide deck."
      />
    </>
  );
}
