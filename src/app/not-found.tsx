import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-sand px-4">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">404</p>
        <h1 className="mt-3 font-display text-3xl text-navy">That page is not here</h1>
        <p className="mt-3 text-muted">The link may be old, or the page is still a draft.</p>
        <Link href="/" className="btn-navy mt-6">
          Back home
        </Link>
      </div>
    </main>
  );
}
