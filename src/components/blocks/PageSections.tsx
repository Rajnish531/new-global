import { blockDefinition } from "./registry";
import type { BlockProps } from "./BlockRenderer";
import type { PageSectionShape } from "@/lib/content";

/**
 * Renders the sections of a page stored in the database.
 *
 * Unknown block types are skipped rather than rendered, so an out-of-date
 * dashboard can never break the public site.
 */
export function PageSections({
  sections,
}: {
  sections: PageSectionShape[];
}) {
  const visible = sections.filter((section) => section.isVisible);

  return (
    <>
      {visible.map((section) => {
        const definition = blockDefinition(section.blockType);
        if (!definition) return null;

        const Component = definition.component as unknown as (
          props: BlockProps,
        ) => React.ReactNode;

        return (
          <Component
            key={section.id}
            title={section.title}
            subtitle={section.subtitle}
            content={(section.content ?? {}) as never}
            settings={(section.settings ?? {}) as never}
          />
        );
      })}
    </>
  );
}
