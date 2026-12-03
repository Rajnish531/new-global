import { AdminSection } from "@/components/admin/AdminSection";
import { SettingsScreen } from "@/components/admin/SettingsScreen";

export const dynamic = "force-dynamic";

export default function AdminSettingsPage() {
  return (
    <AdminSection permission="settings.view">
      <SettingsScreen />
    </AdminSection>
  );
}
