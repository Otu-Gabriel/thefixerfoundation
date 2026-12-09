import type { Metadata } from "next";
import { VolunteerForm } from "@/components/site/forms";
import { PageHero } from "@/components/site/page-hero";

export const metadata: Metadata = { title: "Volunteer" };

export default function VolunteerPage() {
  return (
    <>
      <PageHero eyebrow="Volunteer" title="Bring your time" description="We need people for Saturday classes, health days, skills labs, and the quiet office work that keeps the books straight." />
      <section className="container-page grid gap-10 py-14 lg:grid-cols-2">
        <div className="space-y-4 text-sm leading-7 text-muted">
          <p>Tell us what you can offer and when you are free. Applications land in the admin inbox, where the team marks them as reviewing, accepted, or declined.</p>
          <p>We will not publish your phone number or email.</p>
        </div>
        <VolunteerForm />
      </section>
    </>
  );
}
