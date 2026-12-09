import { DonationStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

type PaystackVerify = {
  status: boolean;
  data?: {
    status: string;
    amount: number;
    currency: string;
    channel?: string;
    reference: string;
  };
};

export function paystackConfigured() {
  return Boolean(process.env.PAYSTACK_SECRET_KEY);
}

export async function initializePaystack(input: {
  email: string;
  amount: number;
  reference: string;
  callbackUrl: string;
  metadata: Record<string, string>;
}) {
  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: input.email,
      amount: input.amount,
      currency: "GHS",
      reference: input.reference,
      callback_url: input.callbackUrl,
      metadata: input.metadata,
    }),
  });
  const body = (await response.json()) as { status?: boolean; message?: string; data?: { authorization_url?: string } };
  if (!response.ok || !body.status || !body.data?.authorization_url) {
    throw new Error(body.message || "Paystack could not start this payment.");
  }
  return body.data.authorization_url;
}

export async function confirmDonation(reference: string) {
  const donation = await prisma.donation.findUnique({ where: { reference } });
  if (!donation) return { ok: false as const, message: "We could not find that donation." };
  if (donation.status === "SUCCESS") return { ok: true as const, donation };

  if (!paystackConfigured()) {
    return { ok: false as const, message: "Paystack is not configured yet." };
  }

  const response = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
    cache: "no-store",
  });
  const body = (await response.json()) as PaystackVerify;
  const paid =
    response.ok &&
    body.status &&
    body.data?.status === "success" &&
    body.data.currency === "GHS" &&
    body.data.amount === donation.amount;

  if (!paid) {
    if (donation.status === "PENDING") {
      await prisma.donation.update({ where: { reference }, data: { status: DonationStatus.FAILED } });
    }
    return { ok: false as const, message: "The payment was not completed." };
  }

  const updated = await prisma.donation.update({
    where: { reference },
    data: {
      status: DonationStatus.SUCCESS,
      paidAt: donation.paidAt ?? new Date(),
      channel: body.data?.channel || "paystack",
    },
  });
  return { ok: true as const, donation: updated };
}
