import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().min(7).max(30),
  area: z.string().trim().min(2).max(80),
  availability: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10).max(4000),
  company: z.string().optional(),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Check the form and try again." }, { status: 400 });
  if (parsed.data.company) return NextResponse.json({ ok: true });
  await prisma.volunteerApplication.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      area: parsed.data.area,
      availability: parsed.data.availability,
      message: parsed.data.message,
    },
  });
  return NextResponse.json({ ok: true });
}
