import { Reveal } from "@/components/site/Reveal";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Eyebrow } from "@/components/site/primitives";

export function HomeContact({
  eyebrow,
  title,
  description,
}: { eyebrow?: string; title?: string; description?: string } = {}) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 lg:py-28">
      <div className="absolute inset-0 gi-grid-lines opacity-70" />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[520px] rounded-full opacity-30 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #08C8D4 0%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[480px] rounded-full opacity-25 blur-[130px]"
        style={{
          background: "radial-gradient(circle, #E72D91 0%, transparent 70%)",
        }}
      />

      <div className="gi-container relative grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>{eyebrow ?? "Contact &amp; project enquiry"}</Eyebrow>
            <h2 className="gi-text-balance mt-5 font-display text-[30px] font-extrabold leading-[1.12] text-white sm:text-[38px] lg:text-[42px]">
              {title ?? "Let&apos;s talk about what you need to build"}
            </h2>
            <p className="gi-text-pretty mt-6 text-[16px] leading-relaxed text-white/60">
              {description ??
                "Whether you have a defined brief or an early idea, we are happy to start with a conversation. We will ask the awkward questions early, because that is what keeps projects on track."}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="mt-10 space-y-5 border-t border-white/10 pt-8">
              {[
                {
                  label: "Response time",
                  value: "Within one business day",
                },
                {
                  label: "Discovery call",
                  value: "45 minutes, no obligation",
                },
                {
                  label: "Working with",
                  value: "Remote delivery, India and other countries",
                },
                {
                  label: "Head office",
                  value: "Jamshedpur, Jharkhand, India",
                },
                {
                  label: "Confidentiality",
                  value: "NDA signed before discovery",
                },
              ].map((item) => (
                <li
                  key={item.label}
                  className="flex flex-col gap-0.5 border-b border-white/[0.07] pb-4 last:border-0"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
                    {item.label}
                  </span>
                  <span className="text-[15px] font-medium text-white/85">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
