import { AdminSection } from "@/components/admin/AdminSection";
import { FaqScreen } from "@/components/admin/FaqScreen";

export const dynamic = "force-dynamic";

export default function AdminFaqsPage() {
  return (
    <AdminSection permission="faqs.view">
      <FaqScreen />
    </AdminSection>
  );
}
