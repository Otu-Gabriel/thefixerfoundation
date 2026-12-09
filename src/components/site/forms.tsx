"use client";

import { FormEvent, useMemo, useState } from "react";

const presets = [20, 50, 100, 250, 500];

async function postJson(url: string, payload: unknown) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await response.json().catch(() => ({}))) as { error?: string; url?: string; ok?: boolean };
  if (!response.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}

export function DonateForm({
  campaigns,
  presetCampaign,
  note,
}: {
  campaigns: { id: string; title: string }[];
  presetCampaign?: string;
  note: string;
}) {
  const initial = useMemo(() => campaigns.find((item) => item.id === presetCampaign)?.id ?? "", [campaigns, presetCampaign]);
  const [amount, setAmount] = useState(100);
  const [custom, setCustom] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const chosen = custom.trim() ? Number(custom) : amount;
    if (!Number.isFinite(chosen) || chosen < 5) {
      setError("The smallest gift we can take online is GHS 5.");
      return;
    }
    setPending(true);
    try {
      const data = await postJson("/api/donate/initialize", {
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        amount: chosen,
        anonymous: form.get("anonymous") === "on",
        message: form.get("message"),
        campaignId: form.get("campaignId") || null,
        company: form.get("company"),
      });
      if (data.url) window.location.href = data.url;
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Payment could not start.");
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl border border-line bg-white p-6 shadow-card">
      <h2 className="font-display text-3xl text-navy">Give in cedis</h2>
      <p className="mt-2 text-sm leading-6 text-muted">{note}</p>
      <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5">
        {presets.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              setAmount(value);
              setCustom("");
            }}
            className={`rounded-2xl border px-3 py-3 text-sm font-semibold ${!custom && amount === value ? "border-orange bg-orange text-white" : "border-line text-navy"}`}
          >
            {value}
          </button>
        ))}
      </div>
      <label className="mt-4 block">
        <span className="label">Other amount (GHS)</span>
        <input className="field" inputMode="decimal" value={custom} onChange={(event) => setCustom(event.target.value)} placeholder="150" />
      </label>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label>
          <span className="label">Name</span>
          <input name="name" required className="field" />
        </label>
        <label>
          <span className="label">Email</span>
          <input name="email" type="email" required className="field" />
        </label>
        <label>
          <span className="label">Phone</span>
          <input name="phone" className="field" />
        </label>
        <label>
          <span className="label">Campaign</span>
          <select name="campaignId" defaultValue={initial} className="field">
            <option value="">Where the need is greatest</option>
            {campaigns.map((campaign) => (
              <option key={campaign.id} value={campaign.id}>
                {campaign.title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-4 block">
        <span className="label">Note to the team</span>
        <textarea name="message" rows={3} className="field" />
      </label>
      <label className="mt-4 flex items-center gap-2 text-sm text-navy">
        <input type="checkbox" name="anonymous" className="h-4 w-4 accent-orange" />
        List this gift as anonymous on the public page
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {error && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
      <button className="btn-primary mt-5 w-full" disabled={pending}>
        {pending ? "Opening Paystack…" : "Continue to Paystack"}
      </button>
    </form>
  );
}

export function ContactForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    const form = new FormData(event.currentTarget);
    try {
      await postJson("/api/contact", Object.fromEntries(form.entries()));
      setDone(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Message not sent.");
    } finally {
      setPending(false);
    }
  }

  if (done) return <p className="rounded-3xl bg-sand p-6 text-navy">Thank you. We have your message and will reply by email.</p>;

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="label">Name</span>
          <input name="name" required className="field" />
        </label>
        <label>
          <span className="label">Email</span>
          <input name="email" type="email" required className="field" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="label">Phone</span>
          <input name="phone" className="field" />
        </label>
        <label>
          <span className="label">Subject</span>
          <input name="subject" required className="field" />
        </label>
      </div>
      <label>
        <span className="label">Message</span>
        <textarea name="message" required rows={5} className="field" />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {error && <p className="text-sm text-red-700">{error}</p>}
      <button className="btn-navy w-fit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export function VolunteerForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const areas = ["Youth skills", "Education", "Health", "Livelihoods", "Events", "Administration"];

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      await postJson("/api/volunteer", Object.fromEntries(new FormData(event.currentTarget).entries()));
      setDone(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Application not sent.");
    } finally {
      setPending(false);
    }
  }

  if (done) return <p className="rounded-3xl bg-sand p-6 text-navy">Thank you for offering your time. The team will be in touch.</p>;

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="label">Name</span>
          <input name="name" required className="field" />
        </label>
        <label>
          <span className="label">Email</span>
          <input name="email" type="email" required className="field" />
        </label>
        <label>
          <span className="label">Phone</span>
          <input name="phone" required className="field" />
        </label>
        <label>
          <span className="label">Area</span>
          <select name="area" className="field" defaultValue={areas[0]}>
            {areas.map((area) => (
              <option key={area}>{area}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span className="label">Availability</span>
        <input name="availability" required className="field" placeholder="Weekends, one evening a week…" />
      </label>
      <label>
        <span className="label">Why you want to help</span>
        <textarea name="message" required rows={5} className="field" />
      </label>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      {error && <p className="text-sm text-red-700">{error}</p>}
      <button className="btn-primary w-fit" disabled={pending}>
        {pending ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}

export function NewsletterForm() {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    try {
      await postJson("/api/newsletter", Object.fromEntries(new FormData(form).entries()));
      setDone(true);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not subscribe.");
    }
  }

  if (done) return <p className="text-sm text-white">You are on the list.</p>;

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
      <label className="sr-only" htmlFor="newsletter-email">
        Email
      </label>
      <input id="newsletter-email" name="email" type="email" required placeholder="Email for updates" className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none" />
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button className="btn-primary shrink-0">Join the list</button>
      {error && <p className="text-sm text-orange">{error}</p>}
    </form>
  );
}
