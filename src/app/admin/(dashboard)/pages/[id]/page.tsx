import { AdminSection } from "@/components/admin/AdminSection";
import { PageBuilder } from "@/components/admin/PageBuilder";

export const dynamic = "force-dynamic";

export default async function AdminPageBuilderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pageId = Number(id);

  if (!Number.isFinite(pageId)) {
    return (
      <div className="rounded-2xl border border-brand-line bg-white px-6 py-10 text-center">
        <p className="font-display text-[17px] font-bold text-ink">
          That page could not be found
        </p>
        <p className="mx-auto mt-2 max-w-md text-[13.5px] leading-relaxed text-brand-slate">
          The page address is not valid. Go back to the pages list and choose a
          page to edit.
        </p>
      </div>
    );
  }

  return (
    <AdminSection permission="pages.view">
      <PageBuilder pageId={pageId} />
    </AdminSection>
  );
}
