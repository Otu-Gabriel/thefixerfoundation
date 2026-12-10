import { Editor } from "@/components/admin/editor";
import { ImageField } from "@/components/admin/image-field";
import { AdminHeader, AreaField, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { asStrings, asValues } from "@/lib/settings";
import { saveSettings } from "@/server/actions/content";

export default async function SettingsPage() {
  await requireUser(["ADMIN", "EDITOR"]);
  const row = await prisma.siteSetting.findUnique({ where: { id: 1 } });
  if (!row) return null;
  const phones = asStrings(row.phones);
  const values = asValues(row.values);

  return (
    <div>
      <AdminHeader title="Site settings" text="This is the copy and contact block used across the public site." />
      <Editor action={saveSettings} submit="Save settings">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Name" name="name" defaultValue={row.name} required />
          <TextField label="Tagline" name="tagline" defaultValue={row.tagline} />
          <TextField label="Email" name="email" defaultValue={row.email} required />
          <TextField label="Website" name="website" defaultValue={row.website} />
          <TextField label="Phone 1" name="phone1" defaultValue={phones[0] ?? ""} />
          <TextField label="Phone 2" name="phone2" defaultValue={phones[1] ?? ""} />
          <TextField label="Phone 3" name="phone3" defaultValue={phones[2] ?? ""} />
          <TextField label="Registration number" name="registrationNumber" defaultValue={row.registrationNumber} />
        </div>
        <TextField label="Address" name="address" defaultValue={row.address} />
        <TextField label="Hero eyebrow" name="heroEyebrow" defaultValue={row.heroEyebrow} />
        <TextField label="Hero title" name="heroTitle" defaultValue={row.heroTitle} />
        <AreaField label="Hero subtitle" name="heroSubtitle" defaultValue={row.heroSubtitle} rows={3} />
        <ImageField name="heroImage" label="Hero image" defaultValue={row.heroImage} />
        <ImageField name="aboutImage" label="About image" defaultValue={row.aboutImage} />
        <AreaField label="About" name="about" defaultValue={row.about} rows={6} />
        <AreaField label="History" name="history" defaultValue={row.history} rows={5} />
        <AreaField label="Mission" name="mission" defaultValue={row.mission} rows={4} />
        <AreaField label="Vision" name="vision" defaultValue={row.vision} rows={4} />
        <div className="rounded-2xl bg-sand p-4">
          <h2 className="font-display text-2xl text-navy">Core values</h2>
          <p className="mt-1 text-sm text-muted">The home page shows a short version. View more opens the full list under Our story on the About page.</p>
        </div>
        {([0, 1, 2, 3] as const).map((index) => (
          <div key={index} className="grid gap-4 rounded-2xl border border-line p-4 sm:grid-cols-2">
            <TextField label={`Core value ${index + 1} title`} name={`valueTitle${index + 1}`} defaultValue={values[index]?.title ?? ""} />
            <TextField label={`Core value ${index + 1} text`} name={`valueText${index + 1}`} defaultValue={values[index]?.text ?? ""} />
          </div>
        ))}
        <AreaField label="Impact introduction" name="impactIntro" defaultValue={row.impactIntro} rows={4} />
        <AreaField label="Giving note" name="givingNote" defaultValue={row.givingNote} rows={3} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="Facebook" name="facebook" defaultValue={row.facebook} />
          <TextField label="Instagram" name="instagram" defaultValue={row.instagram} />
          <TextField label="X" name="twitter" defaultValue={row.twitter} />
          <TextField label="LinkedIn" name="linkedin" defaultValue={row.linkedin} />
          <TextField label="YouTube" name="youtube" defaultValue={row.youtube} />
        </div>
        <AreaField label="Privacy policy" name="privacy" defaultValue={row.privacy} rows={8} />
        <AreaField label="Terms" name="terms" defaultValue={row.terms} rows={6} />
      </Editor>
    </div>
  );
}
