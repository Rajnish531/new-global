import { Quote, ShieldCheck, Handshake, FileText } from "lucide-react";
import { getTestimonials } from "@/lib/content";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionHeading } from "@/components/site/primitives";

export async function HomeTestimonials({
  eyebrow,
  title,
  description,
}: { eyebrow?: string; title?: string; description?: string } = {}) {
  const approvedTestimonials = await getTestimonials();
  if (approvedTestimonials.length > 0) {
    return (
      <section className="relative overflow-hidden bg-brand-cloud py-20 lg:py-28">
        <div className="gi-container">
          <Reveal>
            <SectionHeading
              tone="light"
              eyebrow={eyebrow ?? "Client feedback"}
              title={title ?? "What clients say after working with us"}
              description={
                description ?? "Published with the client's written permission."
              }
              align="center"
            />
          </Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {approvedTestimonials.map((testimonial, i) => (
              <Reveal key={`${testimonial.name}-${i}`} delay={i * 0.08}>
                <figure className="flex h-full flex-col rounded-2xl border border-brand-line bg-white p-7">
                  <Quote className="h-6 w-6 text-brand-blue/50" />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/85">
                    {testimonial.quote}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-brand-line pt-5">
                    <p className="font-display text-[14.5px] font-bold text-ink">
                      {testimonial.name}
                    </p>
                    <p className="mt-0.5 text-[12.5px] text-brand-slate">
                      {testimonial.role}
                      {testimonial.company ? `, ${testimonial.company}` : ""}
                    </p>
                    <p className="mt-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-brand-blue">
                      {testimonial.service}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-brand-cloud py-20 lg:py-28">
      <div className="gi-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <div>
            <Eyebrow tone="light">Client feedback</Eyebrow>
            <h2 className="gi-text-balance mt-5 font-display text-[30px] font-extrabold leading-[1.12] text-ink sm:text-[38px] lg:text-[42px]">
              We publish client feedback only when the client has approved it
            </h2>
            <p className="gi-text-pretty mt-6 text-[16px] leading-relaxed text-brand-slate">
              We would rather show you nothing than show you something
              invented. Every testimonial we publish is written by a client,
              reviewed with them, and used with their written permission — which
              is why this space is empty until one is signed off.
            </p>
            <p className="gi-text-pretty mt-4 text-[16px] leading-relaxed text-brand-slate">
              In the meantime, here is what we can show you without needing
              anyone's permission: the way we work, and what you are entitled to
              expect from us on every engagement.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-5">
            {[
              {
                icon: Handshake,
                title: "Speak to a reference client",
                text: "We will introduce you to a client in a similar sector who has agreed to take a reference call. You can ask us about delivery, communication and how we handled the awkward parts of the project.",
              },
              {
                icon: FileText,
                title: "See a real proposal and plan",
                text: "We can share an anonymised scope, delivery plan and handover checklist drawn from an actual engagement, with client details removed.",
              },
              {
                icon: ShieldCheck,
                title: "Test the working relationship",
                text: "A discovery call and a short technical walkthrough will tell you more about how we operate than any quote on a website can.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl border border-brand-line bg-white p-6"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-[15.5px] font-bold text-ink">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-brand-slate">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
