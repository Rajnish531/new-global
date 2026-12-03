import { AdminSection } from "@/components/admin/AdminSection";
import { UsersScreen } from "@/components/admin/UsersScreen";

export const dynamic = "force-dynamic";

export default function AdminUsersPage() {
  return (
    <AdminSection permission="users.view">
      <UsersScreen />
    </AdminSection>
  );
}
