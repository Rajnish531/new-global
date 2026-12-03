import { AdminSection } from "@/components/admin/AdminSection";
import { PagesScreen } from "@/components/admin/PagesScreen";

export const dynamic = "force-dynamic";

export default function AdminPagesPage() {
  return (
    <AdminSection permission="pages.view">
      <PagesScreen />
    </AdminSection>
  );
}
