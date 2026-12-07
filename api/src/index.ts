import express from "express";
import cors from "cors";
import bcrypt from "bcrypt"
import {signToken , requireAuth,requireRole, type AuthUser} from "./auth.js";
import {eventSchema } from "./validation.js";
import { prisma } from "./db.js";


const app = express();
app.use(cors({ origin: "http://localhost:3000",
   methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
 }));
app.use(express.json());


app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});
// get all events
app.get("/events", async (_req, res) => {
  const events = await prisma.event.findMany({
    orderBy: { startsAt: "asc" },
  });
  res.json(events);
});
//post event with authentication and role check
app.post("/events" , requireAuth , requireRole("ADMIN"), async (req, res) => {
    const parsed = eventSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.issues  });
    }
const { title, description, location, startsAt } = parsed.data;
  const events = await prisma.event.create({
   data: { title, description: description ?? null, location, startsAt },
    
  });
    res.status(201).json(events);
});
//edit event with authentication and role check
app.put("/events/:id" , requireAuth , requireRole("ADMIN"), async (req, res) => {
   const parsed = eventSchema.safeParse(req.body);
  const  id  = Number(req.params["id"]);
    if (!Number.isInteger(id) || !parsed.success) {
      return res.status(400).json({ error: "Invalid id or body"  });
    }
     const existing = await prisma.event.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ error: "Event not found" });
    }
const { title, description, location, startsAt } = parsed.data;
   
    const updated = await prisma.event.update({
      where: { id },
      data: { title, description: description ?? null, location, startsAt },
    });
    res.json(updated);

   
})

app.delete("/events/:id", requireAuth, requireRole("ADMIN"), async (req, res) => {
  const id = Number(req.params["id"]);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const existing = await prisma.event.findUnique({ where: { id } });
  if (!existing) {
    res.status(404).json({ error: "Event not found" });
    return;
  }
  await prisma.registration.deleteMany({ where: { eventId: id } });
  await prisma.event.delete({ where: { id } });
  res.status(204).send();
});
app.post("/events/:id/register", requireAuth, requireRole("CANDIDATE"), async (req, res) => {
  const eventId = Number(req.params["id"]);
  const { id: userId } = res.locals["user"] as AuthUser;
  if (!Number.isInteger(eventId)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const event = await prisma.event.findUnique({ where: { id: eventId } });
  if (!event) {
    res.status(404).json({ error: "Event not found" });
    return;
  }
  try {
    const registration = await prisma.registration.create({ data: { userId, eventId } });
    res.status(201).json(registration);
  } catch (e) {
    if ((e as { code?: string }).code === "P2002") {
      res.status(409).json({ error: "Already registered" });
      return;
    }
    throw e;
  }
});
app.post("/register", async (req, res) => {
  const { name, email , password } = req.body;
  const passwordHash = await bcrypt.hash(password, 10);
  if(password.length < 10) {
    return res.status(400).json({ error: "Password must be at least 10 characters long" });
  }
  if (!name || !email || !password) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  if (await prisma.user.findUnique({ where: { email } })) {
    return res.status(409).json({ error: "Email already in use" });
  }
  
  const user = await prisma.user.create({
    data: { name, email, passwordHash },
  });
  res.json(user);
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  res.json({token: signToken({ id: user.id, role: user.role }),
  user: { id: user.id, name: user.name, email: user.email, role: user.role }, 
  message: "Login successful" });
});
app.get("/auth/me", requireAuth, async (_req, res) => {
  const { id } = res.locals["user"] as AuthUser;
  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, role: true },
  });
  res.json(user);
});

const port = process.env.PORT ?? 4000;
app.listen(port, () => console.log(`API running on port ${port}`));