"use client";

import { useActionState } from "react";
import Link from "next/link";
import { register } from "./actions";
import type { ActionResult } from "@/types/auth";

const initialState: ActionResult = { error: null };

export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(register, initialState);

  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-4 py-16"
      style={{ background: "var(--bg)" }}
    >
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex flex-col items-center gap-4">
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

          <div className="text-center">
            <h1
              className="text-2xl font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              Create an account
            </h1>
            <p
              className="mt-1 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              Already have one?{" "}
              <Link
                href="/login"
                className="font-medium underline underline-offset-2"
                style={{ color: "var(--accent)" }}
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <div
          className="rounded-xl border p-6"
          style={{
            background: "var(--bg-card)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="mb-4 rounded-lg border px-3 py-2.5 text-xs leading-relaxed"
            style={{
              background: "var(--warn-bg)",
              borderColor: "var(--warn-border)",
              color: "var(--warn-text)",
            }}
          >
            <span className="font-semibold">Development only.</span> No rate
            limiting or email verification. Remove before production.{" "}
            <a
              href="https://shubhra.dev/products/nextjs-16-auth-kit"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              Need the full flow?
            </a>
          </div>

          <form action={formAction} className="flex flex-col gap-4">
            {state.error && (
              <p
                id="register-error"
                role="alert"
                aria-live="polite"
                className="rounded-lg border px-3 py-2.5 text-sm"
                style={{
                  background: "var(--error-bg)",
                  borderColor: "var(--error-border)",
                  color: "var(--error-text)",
                }}
              >
                {state.error}
              </p>
            )}

            <label className="flex flex-col gap-1.5">
              <span
                className="text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                Email
              </span>
              <input
                id="email"
                type="email"
                name="email"
                required
                autoComplete="email"
                aria-describedby={state.error ? "register-error" : undefined}
                className="w-full rounded-lg border px-3 py-2.5 text-sm"
                style={{
                  background: "var(--bg-input)",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span
                className="text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                Password
              </span>
              <input
                id="password"
                type="password"
                name="password"
                required
                minLength={8}
                autoComplete="new-password"
                aria-describedby={state.error ? "register-error" : undefined}
                className="w-full rounded-lg border px-3 py-2.5 text-sm"
                style={{
                  background: "var(--bg-input)",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span
                className="text-sm font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                Confirm password
              </span>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                required
                minLength={8}
                autoComplete="new-password"
                aria-describedby={state.error ? "register-error" : undefined}
                className="w-full rounded-lg border px-3 py-2.5 text-sm"
                style={{
                  background: "var(--bg-input)",
                  borderColor: "var(--border)",
                  color: "var(--text-primary)",
                }}
              />
            </label>

            <button
              type="submit"
              disabled={isPending}
              className="mt-1 w-full rounded-lg py-2.5 text-sm font-semibold disabled:opacity-50"
              style={{
                background: "var(--accent)",
                color: "var(--accent-foreground)",
              }}
            >
              {isPending ? "Creating account..." : "Create account"}
            </button>
          </form>
        </div>

        <p
          className="text-center text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          A free scaffold by{" "}
          <a
            href="https://shubhra.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--text-secondary)" }}
          >
            shubhra.dev
          </a>
        </p>
      </div>
    </main>
  );
}
