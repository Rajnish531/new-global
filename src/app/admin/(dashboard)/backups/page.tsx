import { AdminSection } from "@/components/admin/AdminSection";
import { BackupsScreen } from "@/components/admin/BackupsScreen";

export const dynamic = "force-dynamic";

export default function AdminBackupsPage() {
  return (
    <AdminSection permission="backups.view">
      <BackupsScreen />
    </AdminSection>
  );
}
