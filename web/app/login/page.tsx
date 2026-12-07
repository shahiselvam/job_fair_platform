"use client";
import { useActionState } from "react";
import { login } from "./actions";

export default function LoginPage() {
  const [error, formAction, pending] = useActionState(login, null);

  return (
    <main className="mx-auto max-w-sm p-8">
      <h1 className="text-2xl font-bold">Log in</h1>
      <form action={formAction} className="mt-6 space-y-4">
        <label className="block">
          Email
          <input name="email" type="email" required className="mt-1 w-full rounded border p-2" />
        </label>
        <label className="block">
          Password
          <input name="password" type="password" required className="mt-1 w-full rounded border p-2" />
        </label>
        {error && <p role="alert" className="text-red-600">{error}</p>}
        <button disabled={pending} className="rounded bg-black px-4 py-2 text-white">
          {pending ? "Logging in..." : "Log in"}
        </button>
      </form>
    </main>
  );
}