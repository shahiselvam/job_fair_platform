import {cookies} from "next/headers";


export type SessionUser = {
  id: number;
  name: string;
  email: string;
  role: "ADMIN" | "COMPANY" | "CANDIDATE";
};

export async function getSessionUser(): Promise<SessionUser | null> {
 const token = (await cookies()).get("token")?.value;
  if (!token) return null;
  const res = await fetch(`${process.env["API_URL"]}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",

  }); 
  if (!res.ok) return null;
      return (await res.json()) as SessionUser;
}  