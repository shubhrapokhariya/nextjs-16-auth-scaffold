import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth/session";

// This is the real auth guard. proxy.ts only checks cookie presence.
// This decodes and verifies the JWT signature, catching expired or
// tampered tokens that slipped past the edge check.
// Placing the guard here instead of page.tsx protects every route
// under /dashboard automatically, not just the index page.
export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await verifySession();

  if (!session) {
    redirect("/login");
  }

  return <div className="min-h-screen">{children}</div>;
}
