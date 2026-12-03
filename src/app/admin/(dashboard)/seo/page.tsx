import { AdminSection } from "@/components/admin/AdminSection";
import { SeoScreen } from "@/components/admin/SeoScreen";

export const dynamic = "force-dynamic";

export default function AdminSeoPage() {
  return (
    <AdminSection permission="seo.view">
      <SeoScreen />
    </AdminSection>
  );
}
