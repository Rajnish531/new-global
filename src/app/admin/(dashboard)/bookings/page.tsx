import { AdminSection } from "@/components/admin/AdminSection";
import { BookingsScreen } from "@/components/admin/BookingsScreen";

export const dynamic = "force-dynamic";

export default function AdminBookingsPage() {
  return (
    <AdminSection permission="bookings.view">
      <BookingsScreen />
    </AdminSection>
  );
}
