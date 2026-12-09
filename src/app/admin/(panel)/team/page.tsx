import Link from "next/link";
import { DeleteButton } from "@/components/admin/delete-button";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteTeam } from "@/server/actions/content";

export default async function TeamAdmin() {
  await requireUser(["ADMIN", "EDITOR"]);
  const items = await prisma.teamMember.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <AdminHeader title="Team" text="Leave the photo empty to show initials, or upload a consented portrait to Cloudinary." href="/admin/team/new" action="New person" />
      <div className="table-wrap">
        <table className="min-w-full text-sm">
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium text-navy">{item.name}</td>
                <td className="px-4 py-3 text-muted">{item.board ? "Board" : "Staff"} · {item.role}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/team/${item.id}`} className="mr-4 font-semibold text-navy">Edit</Link>
                  <DeleteButton action={deleteTeam.bind(null, item.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
