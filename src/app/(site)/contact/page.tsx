import type { Metadata } from "next";
import { ContactForm } from "@/components/site/forms";
import { PageHero } from "@/components/site/page-hero";
import { telHref } from "@/lib/format";
import { getSettings } from "@/lib/queries";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const settings = await getSettings();
  if (!settings) return null;

  return (
    <>
      <PageHero eyebrow="Contact" title="Write, call, or visit" description="Trinity Avenue, East Legon. We read every message from this form." />
      <section className="container-page grid gap-10 py-14 lg:grid-cols-2">
        <div>
          <p className="text-sm leading-7 text-muted">{settings.address}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {settings.phones.map((phone) => (
              <li key={phone}>
                <a className="font-medium text-navy" href={telHref(phone)}>
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a className="font-medium text-navy" href={`mailto:${settings.email}`}>
                {settings.email}
              </a>
            </li>
          </ul>
          <iframe
            title="Map of East Legon, Accra"
            className="mt-6 h-72 w-full rounded-3xl border border-line"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-0.18%2C5.62%2C-0.14%2C5.65&layer=mapnik&marker=5.636%2C-0.16"
          />
          <div className="mt-6 rounded-3xl bg-sand p-6 text-sm leading-7 text-muted">
            <p>Office conversations are welcome on weekdays. For programme visits, write first so a staff member can meet you.</p>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
