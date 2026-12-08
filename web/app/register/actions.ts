"use server";
import { redirect } from "next/navigation";

export async function register(
  _prev: string | null,
  formData: FormData,
): Promise<string | null> {
  const res = await fetch(`${process.env["API_URL"]}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    }),
  });
  if (res.status === 409) return "That email is already registered";
  if (!res.ok) return "Please check your details (password needs 8+ characters)";
  redirect("/login");
}