import { AdminSection } from "@/components/admin/AdminSection";
import { ReportsScreen } from "@/components/admin/ReportsScreen";

export const dynamic = "force-dynamic";

export default function AdminAnalyticsPage() {
  return (
    <AdminSection permission="analytics.view">
      <ReportsScreen />
    </AdminSection>
  );
}
