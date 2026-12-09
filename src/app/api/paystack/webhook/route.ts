import { createHmac, timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { confirmDonation } from "@/lib/paystack";

export async function POST(request: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) return NextResponse.json({ error: "Not configured" }, { status: 400 });
  const raw = await request.text();
  const signature = request.headers.get("x-paystack-signature") || "";
  const digest = createHmac("sha512", secret).update(raw).digest("hex");
  const left = Buffer.from(digest);
  const right = Buffer.from(signature);
  if (left.length !== right.length || !timingSafeEqual(left, right)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }
  const event = JSON.parse(raw) as { event?: string; data?: { reference?: string } };
  if (event.event === "charge.success" && event.data?.reference) {
    await confirmDonation(event.data.reference);
  }
  return NextResponse.json({ ok: true });
}
