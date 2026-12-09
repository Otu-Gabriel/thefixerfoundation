import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { getSettings } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  let settings = null;
  let failed = false;
  try {
    settings = await getSettings();
  } catch {
    failed = true;
  }

  if (failed || !settings) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Setup</p>
        <h1 className="mt-3 font-display text-4xl text-navy">The database is not ready</h1>
        <p className="mt-4 leading-7 text-muted">
          Check <code>DATABASE_URL</code> in <code>.env</code>, then run <code>npx prisma db push</code> and <code>npx prisma db seed</code>.
        </p>
      </main>
    );
  }

  return (
    <>
      <Header settings={settings} />
      <main>{children}</main>
      <Footer settings={settings} />
    </>
  );
}
