import { AdminSection } from "@/components/admin/AdminSection";
import { PortfolioScreen } from "@/components/admin/PortfolioScreen";

export const dynamic = "force-dynamic";

export default function AdminPortfolioPage() {
  return (
    <AdminSection permission="portfolio.view">
      <PortfolioScreen />
    </AdminSection>
  );
}
