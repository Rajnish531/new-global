import { AdminSection } from "@/components/admin/AdminSection";
import { LeadsScreen } from "@/components/admin/LeadsScreen";

export const dynamic = "force-dynamic";

export default function AdminLeadsPage() {
  return (
    <AdminSection permission="leads.view">
      <LeadsScreen />
    </AdminSection>
  );
}
