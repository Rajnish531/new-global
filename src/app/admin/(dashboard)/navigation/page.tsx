import { AdminSection } from "@/components/admin/AdminSection";
import { NavigationScreen } from "@/components/admin/NavigationScreen";

export const dynamic = "force-dynamic";

export default function AdminNavigationPage() {
  return (
    <AdminSection permission="settings.view">
      <NavigationScreen />
    </AdminSection>
  );
}
