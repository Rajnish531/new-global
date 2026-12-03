import { AdminSection } from "@/components/admin/AdminSection";
import { ActivityScreen } from "@/components/admin/ActivityScreen";

export const dynamic = "force-dynamic";

export default function AdminActivityPage() {
  return (
    <AdminSection permission="dashboard.view">
      <ActivityScreen />
    </AdminSection>
  );
}
