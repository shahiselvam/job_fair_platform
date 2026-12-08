"use client";
import  { useActionState } from "react";
import { RegisterforEvent } from "./actions";

export const RegisterButton = ({ eventId }: { eventId: number }) => {
      const [message, action, pending] = useActionState(
    RegisterforEvent.bind(null, eventId),
    null,
  );

  return (
     <form action={action} className="mt-6">
      <button disabled={pending} className="rounded bg-black px-4 py-2 text-white">
        {pending ? "Registering..." : "Register for this event"}
      </button>
      {message && <p role="status" className="mt-2">{message}</p>}
    </form>
  )
    
}
