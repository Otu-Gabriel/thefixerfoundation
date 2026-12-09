import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { cedisToPesewas } from "@/lib/format";
import { initializePaystack, paystackConfigured } from "@/lib/paystack";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  amount: z.coerce.number().min(5).max(100000),
  anonymous: z.boolean().optional().default(false),
  message: z.string().trim().max(300).optional().or(z.literal("")),
  campaignId: z.string().nullable().optional(),
  company: z.string().optional(),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Check the amount and your details." }, { status: 400 });
  if (parsed.data.company) return NextResponse.json({ error: "Could not start payment." }, { status: 400 });
  if (!paystackConfigured()) {
    return NextResponse.json({ error: "Online giving is not switched on yet. Add a Paystack secret key." }, { status: 400 });
  }

  const campaignId = parsed.data.campaignId || null;
  if (campaignId) {
    const campaign = await prisma.campaign.findFirst({ where: { id: campaignId, status: "PUBLISHED" } });
    if (!campaign) return NextResponse.json({ error: "That campaign is not open." }, { status: 400 });
  }

  const reference = `TFF${Date.now().toString(36)}${randomBytes(3).toString("hex")}`.toUpperCase();
  const amount = cedisToPesewas(parsed.data.amount);
  await prisma.donation.create({
    data: {
      reference,
      amount,
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || "",
      anonymous: parsed.data.anonymous,
      message: parsed.data.message || "",
      campaignId,
      channel: "paystack",
    },
  });

  try {
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const url = await initializePaystack({
      email: parsed.data.email,
      amount,
      reference,
      callbackUrl: `${appUrl}/donate/callback`,
      metadata: {
        name: parsed.data.name,
        campaignId: campaignId ?? "",
      },
    });
    return NextResponse.json({ url });
  } catch (error) {
    await prisma.donation.update({ where: { reference }, data: { status: "FAILED" } });
    const message = error instanceof Error ? error.message : "Paystack could not start this payment.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
