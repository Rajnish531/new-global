"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/company";

export function FaqAccordion({
  items,
  tone = "dark",
}: {
  items: Faq[];
  tone?: "dark" | "light";
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className="divide-y"
    >
      {items.map((item, i) => (
        <AccordionPrimitive.Item
          key={item.question}
          value={`item-${i}`}
          className={
            tone === "dark" ? "border-white/10" : "border-brand-line"
          }
        >
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger
              className={`group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors ${
                tone === "dark"
                  ? "text-white/85 hover:text-white"
                  : "text-ink hover:text-brand-blue"
              }`}
            >
              <span className="font-display text-[16px] font-bold leading-snug sm:text-[17px]">
                {item.question}
              </span>
              <span
                className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-data-[state=open]:rotate-45 ${
                  tone === "dark"
                    ? "border-white/15 text-white/70 group-hover:border-brand-cyan/50 group-hover:text-brand-cyan"
                    : "border-ink/12 text-brand-slate group-hover:border-brand-blue/40 group-hover:text-brand-blue"
                }`}
              >
                <Plus className="h-4 w-4" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content
            className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
          >
            <p
              className={`gi-text-pretty max-w-3xl pb-6 pr-10 text-[14.5px] leading-relaxed ${
                tone === "dark" ? "text-white/58" : "text-brand-slate"
              }`}
            >
              {item.answer}
            </p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
