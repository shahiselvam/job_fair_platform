"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const RegisterforEvent = async ( eventId: number,
  _prev: string | null,) : Promise<string | null> => {

      const token = (await cookies()).get("token")?.value;
      if (!token) redirect("/login");

  const res = await fetch(`${process.env["API_URL"]}/events/${eventId}/register`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.status === 201) return "You are registered!";
  if (res.status === 409) return "You are already registered";
  if (res.status === 403) return "Only candidates can register";
  return "Something went wrong";

}