import { AdminSection } from "@/components/admin/AdminSection";
import { ServicesScreen } from "@/components/admin/ServicesScreen";

export const dynamic = "force-dynamic";

export default function AdminServicesPage() {
  return (
    <AdminSection permission="services.view">
      <ServicesScreen />
    </AdminSection>
  );
}
