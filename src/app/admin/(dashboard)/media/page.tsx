import { AdminSection } from "@/components/admin/AdminSection";
import { MediaScreen } from "@/components/admin/MediaScreen";

export const dynamic = "force-dynamic";

export default function AdminMediaPage() {
  return (
    <AdminSection permission="media.view">
      <MediaScreen />
    </AdminSection>
  );
}
