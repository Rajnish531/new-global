import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin dashboard",
  description: "Internal dashboard for reviewing stored enquiries and consultation requests.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="bg-brand-cloud py-16 lg:py-20">
      <div className="gi-container">
        <div className="mb-8">
          <span className="gi-eyebrow text-brand-blue/70">Internal</span>
          <h1 className="mt-3 font-display text-[28px] font-extrabold text-ink sm:text-[34px]">
            Enquiry dashboard
          </h1>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-brand-slate">
            Every enquiry and consultation request submitted through the website
            is written to the database and listed here. Email delivery status is
            shown against each record, so nothing depends on an inbox alone.
          </p>
        </div>

        <AdminDashboard />
      </div>
    </section>
  );
}
