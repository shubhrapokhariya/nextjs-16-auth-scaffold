import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth/session";
import { logout } from "@/app/logout/actions";

// verifySession is called again here even though the layout already
// called it. This closes a narrow edge case where a cookie could be
// deleted between the layout check and this render, which would
// otherwise produce a silent "Signed in as undefined" instead of
// redirecting. The cost is one extra JWT decode per page load.
export default async function DashboardPage() {
  const session = await verifySession();

  if (!session) {
    redirect("/login");
  }

  const initials = session.email.slice(0, 2).toUpperCase();

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-4 py-16"
      style={{ background: "var(--bg)" }}
    >
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex flex-col items-center">
          <a
            href="https://shubhra.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded px-2 py-0.5 text-xs font-semibold tracking-wide"
            style={{
              background: "var(--accent)",
              color: "var(--accent-foreground)",
            }}
          >
            shubhra.dev
          </a>
        </div>

        <div
          className="rounded-xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full text-base font-bold"
              style={{
                background: "rgba(45,212,191,0.12)",
                color: "var(--accent)",
                border: "1px solid rgba(45,212,191,0.25)",
              }}
            >
              {initials}
            </div>

            <div>
              <p
                className="text-xs font-medium uppercase tracking-widest"
                style={{ color: "var(--text-muted)" }}
              >
                Signed in as
              </p>
              <p
                className="mt-1 text-sm font-medium"
                style={{ color: "var(--text-primary)" }}
              >
                {session.email}
              </p>
            </div>

            <div
              className="w-full rounded-lg border px-4 py-3 text-left"
              style={{
                background: "rgba(45,212,191,0.04)",
                borderColor: "rgba(45,212,191,0.15)",
              }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--accent)" }}
              >
                Session active
              </p>
              <p
                className="mt-1 text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                JWT stored in an httpOnly cookie. Verified server-side on every
                protected route.
              </p>
            </div>

            <form action={logout} className="w-full">
              <button
                type="submit"
                className="w-full rounded-lg border py-2.5 text-sm font-semibold"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-secondary)",
                }}
              >
                Sign out
              </button>
            </form>
          </div>
        </div>

        <p
          className="text-center text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          Want OAuth, roles, and an admin panel?{" "}
          <a
            href="https://shubhra.dev/products/nextjs-16-auth-kit"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--accent)" }}
          >
            See the full Auth Kit
          </a>
        </p>
      </div>
    </main>
  );
}
