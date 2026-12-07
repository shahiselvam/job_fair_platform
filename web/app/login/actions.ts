"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(
  _prev: string | null,
  formData: FormData,
): Promise<string | null> {
  const res = await fetch(`${process.env["API_URL"]}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: formData.get("email"),
      password: formData.get("password"),
    }),
  });
  if (!res.ok) return "Wrong email or password";

  const { token } = (await res.json()) as { token: string };
  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
  });
  redirect("/");
}