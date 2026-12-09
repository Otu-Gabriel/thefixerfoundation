import { Logo } from "@/components/logo";
import { LoginForm } from "@/app/admin/login/login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo light />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">Admin</p>
          <h1 className="mt-3 font-display text-5xl">Keep the public story and the books in step.</h1>
        </div>
        <p className="text-sm text-white/70">East Legon, Accra</p>
      </section>
      <section className="grid place-items-center bg-sand px-4 py-16">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-card">
          <h2 className="font-display text-3xl text-navy">Sign in</h2>
          <div className="mt-6">
            <LoginForm />
          </div>
        </div>
      </section>
    </main>
  );
}
