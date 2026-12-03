import {z} from "zod";


export const eventSchema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
  location: z.string().min(2),
  startsAt: z.coerce.date(),
});
