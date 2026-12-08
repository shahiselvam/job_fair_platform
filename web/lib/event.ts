export type EventItem = {
      id: number;
  title: string;
  description: string | null;
  location: string;
  startsAt: string;
}


export const getEvent = async (id: string): Promise<EventItem | null> => {
  const res = await fetch(`${process.env["API_URL"]}/events/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return (await res.json()) as EventItem;
};