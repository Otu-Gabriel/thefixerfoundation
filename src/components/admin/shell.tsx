"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BadgeDollarSign,
  Briefcase,
  Calendar,
  CircleHelp,
  FileBarChart,
  HandHeart,
  Handshake,
  HeartHandshake,
  Images,
  Inbox,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Newspaper,
  Scale,
  ScrollText,
  Settings,
  ShieldCheck,
  TrendingUp,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { logout } from "@/server/actions/auth";

type RoleName = "ADMIN" | "FINANCE" | "EDITOR";

const groups: { label: string; items: { href: string; label: string; roles: RoleName[]; icon: typeof LayoutDashboard }[] }[] = [
  {
    label: "Content",
    items: [
      { href: "/admin/programs", label: "Programs", roles: ["ADMIN", "EDITOR"], icon: Briefcase },
      { href: "/admin/stories", label: "Stories", roles: ["ADMIN", "EDITOR"], icon: Newspaper },
      { href: "/admin/events", label: "Events", roles: ["ADMIN", "EDITOR"], icon: Calendar },
      { href: "/admin/team", label: "Team", roles: ["ADMIN", "EDITOR"], icon: Users },
      { href: "/admin/gallery", label: "Gallery", roles: ["ADMIN", "EDITOR"], icon: Images },
      { href: "/admin/testimonials", label: "Quotes", roles: ["ADMIN", "EDITOR"], icon: MessageSquareQuote },
      { href: "/admin/faqs", label: "FAQ", roles: ["ADMIN", "EDITOR"], icon: CircleHelp },
      { href: "/admin/impact", label: "Impact figures", roles: ["ADMIN", "EDITOR"], icon: TrendingUp },
    ],
  },
  {
    label: "Fundraising",
    items: [
      { href: "/admin/campaigns", label: "Campaigns", roles: ["ADMIN", "EDITOR"], icon: HeartHandshake },
      { href: "/admin/partners", label: "Partners", roles: ["ADMIN", "EDITOR"], icon: Handshake },
      { href: "/admin/donations", label: "Donations", roles: ["ADMIN", "FINANCE"], icon: BadgeDollarSign },
    ],
  },
  {
    label: "Inbox",
    items: [
      { href: "/admin/volunteers", label: "Volunteers", roles: ["ADMIN", "EDITOR"], icon: HandHeart },
      { href: "/admin/messages", label: "Messages", roles: ["ADMIN", "EDITOR"], icon: Inbox },
      { href: "/admin/subscribers", label: "Subscribers", roles: ["ADMIN", "EDITOR"], icon: Mail },
    ],
  },
  {
    label: "Accountability",
    items: [
      { href: "/admin/finance", label: "Ledger", roles: ["ADMIN", "FINANCE"], icon: Scale },
      { href: "/admin/reports", label: "Reports", roles: ["ADMIN", "FINANCE"], icon: FileBarChart },
      { href: "/admin/audit", label: "Audit log", roles: ["ADMIN", "FINANCE"], icon: ScrollText },
    ],
  },
  {
    label: "System",
    items: [
      { href: "/admin/users", label: "Users", roles: ["ADMIN"], icon: UserCog },
      { href: "/admin/settings", label: "Site settings", roles: ["ADMIN", "EDITOR"], icon: Settings },
      { href: "/admin/account", label: "Password", roles: ["ADMIN", "EDITOR", "FINANCE"], icon: ShieldCheck },
    ],
  },
];

export function AdminShell({ user, children }: { user: { name: string; role: RoleName }; children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Fixer admin</p>
        <p className="mt-1 font-display text-2xl text-white">Dashboard</p>
      </div>
      <div className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
        <Link href="/admin" className={linkClass(pathname === "/admin")} onClick={() => setOpen(false)}>
          <LayoutDashboard className="h-4 w-4" /> Overview
        </Link>
        {groups.map((group) => {
          const items = group.items.filter((item) => item.roles.includes(user.role));
          if (!items.length) return null;
          return (
            <div key={group.label}>
              <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40">{group.label}</p>
              <div className="mt-2 space-y-1">
                {items.map((item) => {
                  const Icon = item.icon;
                  const on = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link key={item.href} href={item.href} className={linkClass(on)} onClick={() => setOpen(false)}>
                      <Icon className="h-4 w-4" /> {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t border-white/10 p-4">
        <p className="text-sm font-semibold text-white">{user.name}</p>
        <p className="text-xs text-white/50">{user.role}</p>
        <form action={logout}>
          <button className="mt-3 inline-flex items-center gap-2 text-sm text-orange">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-sand">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 bg-navy text-white lg:block">{nav}</aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button className="absolute inset-0 bg-navy-deep/60" aria-label="Close menu" onClick={() => setOpen(false)} />
          <aside className="relative h-full w-72 bg-navy text-white">{nav}</aside>
        </div>
      )}
      <div className="lg:pl-72">
        <div className="flex items-center justify-between border-b border-line bg-white px-4 py-3 lg:px-8">
          <button className="rounded-full border border-line p-2 lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <p className="text-sm text-muted">The Fixer Foundation</p>
          <Link href="/" className="text-sm font-semibold text-navy">
            View site
          </Link>
          <button className="hidden" aria-hidden>
            <X />
          </button>
        </div>
        <div className="px-4 py-6 lg:px-8">{children}</div>
      </div>
    </div>
  );
}

function linkClass(active: boolean) {
  return `flex items-center gap-2 rounded-2xl px-3 py-2 text-sm ${active ? "bg-white/10 text-orange" : "text-white/80 hover:bg-white/5"}`;
}
