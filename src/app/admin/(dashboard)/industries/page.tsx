import { AdminSection } from "@/components/admin/AdminSection";
import { IndustriesScreen } from "@/components/admin/IndustriesScreen";

export const dynamic = "force-dynamic";

export default function AdminIndustriesPage() {
  return (
    <AdminSection permission="industries.view">
      <IndustriesScreen />
    </AdminSection>
  );
}
