"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { PublicSettings } from "@/lib/settings";
import { telHref } from "@/lib/format";

const links = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/stories", label: "Stories" },
  { href: "/impact", label: "Impact" },
  { href: "/events", label: "Events" },
  { href: "/accountability", label: "Accountability" },
];

const more = [
  { href: "/volunteer", label: "Volunteer" },
  { href: "/campaigns", label: "Campaigns" },
  { href: "/partners", label: "Partners" },
  { href: "/gallery", label: "Gallery" },
  { href: "/team", label: "Team" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

function active(path: string, href: string) {
  return path === href || path.startsWith(`${href}/`);
}

export function Header({ settings }: { settings: PublicSettings }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const phone = settings.phones[0];

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-navy text-sm text-white/85 sm:block">
        <div className="container-page flex items-center justify-between gap-4 py-2">
          <p>{settings.tagline}</p>
          <div className="flex items-center gap-4">
            {phone && (
              <a href={telHref(phone)} className="hover:text-white">
                {phone}
              </a>
            )}
            <a href={`mailto:${settings.email}`} className="hover:text-white">
              {settings.email}
            </a>
          </div>
        </div>
      </div>
      <div className="border-b border-line bg-white/95 backdrop-blur">
        <div className="container-page flex items-center gap-4 py-3">
          <Link href="/" aria-label="The Fixer Foundation home" onClick={() => setOpen(false)}>
            <Logo compact />
          </Link>
          <nav className="ml-auto hidden items-center gap-5 xl:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium ${active(path, link.href) ? "text-orange-deep" : "text-navy hover:text-orange-deep"}`}
              >
                {link.label}
              </Link>
            ))}
            <details className="relative">
              <summary className="cursor-pointer list-none text-sm font-medium text-navy">Involve</summary>
              <div className="absolute right-0 top-8 w-48 rounded-2xl border border-line bg-white p-2 shadow-card">
                {more.map((link) => (
                  <Link key={link.href} href={link.href} className="block rounded-xl px-3 py-2 text-sm text-navy hover:bg-sand">
                    {link.label}
                  </Link>
                ))}
              </div>
            </details>
            <form action="/search" className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input name="q" placeholder="Search" aria-label="Search the site" className="w-36 rounded-full border border-line py-2 pl-9 pr-3 text-sm outline-none focus:border-orange" />
            </form>
          </nav>
          <Link href="/donate" className="btn-primary ml-auto px-4 py-2 xl:ml-0">
            Donate
          </Link>
          <button className="rounded-full border border-line p-2 xl:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div className="border-t border-line bg-white xl:hidden">
            <div className="container-page grid gap-1 py-3">
              <form action="/search" className="mb-2">
                <input name="q" placeholder="Search the site" aria-label="Search the site" className="field" />
              </form>
              {[...links, ...more].map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-2 text-sm font-medium text-navy hover:bg-sand">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
