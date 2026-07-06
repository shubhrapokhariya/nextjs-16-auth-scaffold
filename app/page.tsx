import Link from "next/link";

const codeLines = [
  "// lib/auth/session.ts",
  'import { SignJWT, jwtVerify } from "jose";',
  'import { cookies } from "next/headers";',
  "",
  "export async function createSession(",
  "  userId: string,",
  "  email: string",
  "): Promise<void> {",
  "  const token = await new SignJWT({ userId, email })",
  '    .setProtectedHeader({ alg: "HS256" })',
  '    .setExpirationTime("7d")',
  "    .sign(getSecretKey());",
  "",
  "  const cookieStore = await cookies();",
  '  cookieStore.set("session", token, {',
  "    httpOnly: true,",
  '    secure: process.env.NODE_ENV === "production",',
  '    sameSite: "lax",',
  "  });",
  "}",
];

export default function HomePage() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-4 py-16"
      style={{ background: "var(--bg)" }}
    >
      <div className="flex w-full max-w-2xl flex-col gap-10">
        <div className="flex flex-col gap-6">
          <a
            href="https://shubhra.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit self-center rounded px-2 py-0.5 text-xs font-semibold tracking-wide"
            style={{
              background: "var(--accent)",
              color: "var(--accent-foreground)",
            }}
          >
            shubhra.dev
          </a>

          <div className="flex flex-col gap-3 text-center">
            <h1
              className="text-4xl font-bold tracking-tight"
              style={{ color: "var(--text-primary)" }}
            >
              Next.js 16 Auth Scaffold
            </h1>
            <p
              className="mx-auto max-w-md text-base leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              Session auth wired from scratch. Server actions, signed JWT
              cookies, bcrypt, direct Postgres. No auth library, no magic.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 text-xs font-mono">
            {["jose", "bcryptjs", "pg", "server actions", "proxy.ts"].map(
              (tag) => (
                <span
                  key={tag}
                  className="rounded-full border px-3 py-1"
                  style={{
                    borderColor: "var(--border-focus)",
                    color: "var(--accent)",
                    background: "rgba(45,212,191,0.06)",
                  }}
                >
                  {tag}
                </span>
              ),
            )}
          </div>
        </div>

        <div
          className="w-full overflow-hidden rounded-xl border"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="flex items-center gap-1.5 border-b px-4 py-3"
            style={{ borderColor: "var(--border)" }}
          >
            <span className="h-2.5 w-2.5 rounded-full bg-red-500 opacity-70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500 opacity-70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500 opacity-70" />
            <span
              className="ml-2 text-xs font-mono"
              style={{ color: "var(--text-muted)" }}
            >
              lib/auth/session.ts
            </span>
          </div>
          <pre
            className="overflow-x-auto p-5 text-xs leading-relaxed font-mono"
            style={{ color: "var(--text-secondary)" }}
          >
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-3">
            <Link
              href="/register"
              className="rounded-lg px-5 py-2.5 text-sm font-semibold"
              style={{
                background: "var(--accent)",
                color: "var(--accent-foreground)",
              }}
            >
              Try the demo
            </Link>
            <a
              href="https://github.com/shubhrapokhariya/nextjs-16-auth-scaffold"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border px-5 py-2.5 text-sm font-semibold"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
            >
              View on GitHub
            </a>
          </div>

          <p
            className="text-center text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            Need OAuth, email verification, roles, and an admin panel?{" "}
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
      </div>
    </main>
  );
}
