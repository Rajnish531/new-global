import { AdminSection } from "@/components/admin/AdminSection";
import { BlogScreen } from "@/components/admin/BlogScreen";

export const dynamic = "force-dynamic";

export default function AdminBlogPage() {
  return (
    <AdminSection permission="posts.view">
      <BlogScreen />
    </AdminSection>
  );
}
