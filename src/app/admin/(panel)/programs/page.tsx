import Link from "next/link";
import { DeleteButton } from "@/components/admin/delete-button";
import { AdminHeader } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { deleteProgram } from "@/server/actions/content";

export default async function ProgramsAdmin() {
  await requireUser(["ADMIN", "EDITOR"]);
  const items = await prisma.program.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <AdminHeader title="Programs" text="These cards fill the public programs page." href="/admin/programs/new" action="New program" />
      <div className="table-wrap">
        <table className="min-w-full text-sm">
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium text-navy">{item.title}</td>
                <td className="px-4 py-3 text-muted">{item.status}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/programs/${item.id}`} className="mr-4 font-semibold text-navy">Edit</Link>
                  <DeleteButton action={deleteProgram.bind(null, item.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
