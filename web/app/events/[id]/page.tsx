import Link from "next/link";
import { notFound } from "next/navigation";
import { getEvent } from "@/lib/event";
import { getSessionUser } from "@/lib/session";
import {RegisterButton} from "./registerButton";

type Props = { params: Promise<{ id: string }> };

const EventPage = async ({ params }: Props) => {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();
  const user = await getSessionUser();

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">{event?.title}</h1>
      <p className="mt-2">{event?.location}</p>
      <p>{new Date(event?.startsAt).toLocaleString("en-GB")}</p>
      {event?.description && <p className="mt-4">{event?.description}</p>}

      {user?.role === "CANDIDATE" && <RegisterButton eventId={event?.id} />}
      {!user && (
        <p className="mt-6">
          <Link href="/login" className="underline">Log in</Link> to register.
        </p>
      )}
    </main>
  );
};

export default EventPage;