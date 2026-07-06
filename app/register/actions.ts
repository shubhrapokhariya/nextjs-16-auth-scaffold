"use server";

import { redirect } from "next/navigation";
import { DatabaseError } from "pg";
import { getUserByEmail, createUser } from "@/lib/db";
import { hashPassword } from "@/lib/auth/password";
import type { ActionResult } from "@/types/auth";

const PG_UNIQUE_VIOLATION = "23505";

export async function register(
  _previousState: ActionResult,
  formData: FormData,
): Promise<ActionResult> {
  const email = formData.get("email");
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof confirmPassword !== "string"
  ) {
    return { error: "All fields are required." };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const trimmedPassword = password.trim();
  const trimmedConfirmPassword = confirmPassword.trim();

  if (!normalizedEmail || !trimmedPassword || !trimmedConfirmPassword) {
    return { error: "All fields are required." };
  }

  if (trimmedPassword.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  if (trimmedPassword !== trimmedConfirmPassword) {
    return { error: "Passwords do not match." };
  }

  const existingUser = await getUserByEmail(normalizedEmail);

  if (existingUser) {
    return { error: "An account with that email already exists." };
  }

  try {
    const passwordHash = await hashPassword(trimmedPassword);
    await createUser(normalizedEmail, passwordHash);
  } catch (err) {
    if (err instanceof DatabaseError && err.code === PG_UNIQUE_VIOLATION) {
      return { error: "An account with that email already exists." };
    }

    throw err;
  }

  redirect("/login");
}
