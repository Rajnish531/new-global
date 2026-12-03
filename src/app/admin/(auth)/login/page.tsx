import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/admin/session";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; setup?: string; reset?: string }>;
}) {
  const user = await getSessionUser();
  if (user) redirect("/admin");

  const params = await searchParams;

  return (
    <LoginForm
      next={params.next}
      mode={
        params.setup === "1"
          ? "setup"
          : params.reset === "1"
            ? "reset"
            : "signin"
      }
    />
  );
}
