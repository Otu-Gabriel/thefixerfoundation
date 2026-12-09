import Link from "next/link";
import { BrandRule, Logo } from "@/components/logo";
import { NewsletterForm } from "@/components/site/forms";
import { PublicSettings } from "@/lib/settings";
import { telHref } from "@/lib/format";

const explore = [
  ["About", "/about"],
  ["Programs", "/programs"],
  ["Stories", "/stories"],
  ["Impact", "/impact"],
  ["Events", "/events"],
  ["Gallery", "/gallery"],
  ["Team", "/team"],
];

const support = [
  ["Donate", "/donate"],
  ["Volunteer", "/volunteer"],
  ["Campaigns", "/campaigns"],
  ["Partners", "/partners"],
  ["Accountability", "/accountability"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
];

export function Footer({ settings }: { settings: PublicSettings }) {
  const socials = [
    ["Facebook", settings.facebook],
    ["Instagram", settings.instagram],
    ["X", settings.twitter],
    ["LinkedIn", settings.linkedin],
    ["YouTube", settings.youtube],
  ].filter((item) => item[1]);

  return (
    <footer className="mt-20 bg-navy text-white">
      <div className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <div className="mt-4 max-w-[12rem]">
              <div className="flex h-[3px]">
                <div className="h-full flex-1 bg-white" />
                <div className="h-full w-10 bg-orange" />
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/75">{settings.tagline}</p>
            <p className="mt-4 text-sm leading-6 text-white/75">{settings.address}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Explore</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {explore.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Support</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {support.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">Contact</h2>
            <ul className="mt-4 space-y-2 text-sm text-white/80">
              {settings.phones.map((phone) => (
                <li key={phone}>
                  <a href={telHref(phone)} className="hover:text-white">
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${settings.email}`} className="hover:text-white">
                  {settings.email}
                </a>
              </li>
              <li>
                <a href={settings.website} className="hover:text-white">
                  {settings.website.replace(/^https?:\/\//, "")}
                </a>
              </li>
            </ul>
            {socials.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                {socials.map(([label, href]) => (
                  <a key={label} href={href} className="text-white/80 hover:text-white" target="_blank" rel="noreferrer">
                    {label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6">
          <NewsletterForm />
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/60">
            <p>
              © {new Date().getFullYear()} {settings.name}
              {settings.registrationNumber ? ` · ${settings.registrationNumber}` : ""}
            </p>
            <div className="flex gap-4">
              <Link href="/privacy" className="hover:text-white">Privacy</Link>
              <Link href="/terms" className="hover:text-white">Terms</Link>
              <Link href="/admin" className="hover:text-white">Admin</Link>
            </div>
          </div>
          <BrandRule className="mt-6 max-w-xs [&_div:first-child]:bg-white" />
        </div>
      </div>
    </footer>
  );
}
