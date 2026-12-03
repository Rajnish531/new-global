import { AdminSection } from "@/components/admin/AdminSection";
import { IntegrationsScreen } from "@/components/admin/IntegrationsScreen";

export const dynamic = "force-dynamic";

export default function AdminIntegrationsPage() {
  return (
    <AdminSection permission="integrations.view">
      <IntegrationsScreen />
    </AdminSection>
  );
}
