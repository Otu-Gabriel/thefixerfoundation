import { DeleteButton } from "@/components/admin/delete-button";
import { Editor } from "@/components/admin/editor";
import { AdminHeader, Check, SelectField, TextField } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth";
import { formatDate, formatMoney, pesewasToCedisInput, toDateInput } from "@/lib/format";
import { prisma } from "@/lib/prisma";
import { deleteFinance, saveFinance } from "@/server/actions/finance";

export default async function FinanceAdmin({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requireUser(["ADMIN", "FINANCE"]);
  const id = (await searchParams).id;
  const [items, current] = await Promise.all([
    prisma.financeEntry.findMany({ orderBy: { entryDate: "desc" } }),
    id ? prisma.financeEntry.findUnique({ where: { id } }) : Promise.resolve(null),
  ]);
  return (
    <div>
      <AdminHeader title="Ledger" text="Published lines appear on the public accountability page. Keep drafts until you are ready to stand behind them." />
      <Editor key={current?.id ?? "new"} action={saveFinance}>
        <input type="hidden" name="id" value={current?.id ?? ""} />
        <div className="grid gap-4 sm:grid-cols-2">
          <SelectField
            label="Type"
            name="type"
            defaultValue={current?.type ?? "EXPENSE"}
            options={[
              { value: "INCOME", label: "Income" },
              { value: "EXPENSE", label: "Expense" },
            ]}
          />
          <TextField label="Category" name="category" defaultValue={current?.category ?? "Programmes"} placeholder="Donations, Grants, Programmes, Operations, Administration" />
          <TextField label="Amount (GHS)" name="amountCedis" defaultValue={current ? pesewasToCedisInput(current.amount) : ""} required />
          <TextField label="Date" name="entryDate" type="date" defaultValue={current ? toDateInput(current.entryDate) : ""} required />
          <TextField label="Reference" name="reference" defaultValue={current?.reference} />
        </div>
        <TextField label="Description" name="description" defaultValue={current?.description} required />
        <Check label="Publish on the public accountability page" name="published" defaultChecked={current?.published ?? false} />
      </Editor>
      <div className="table-wrap mt-6">
        <table className="min-w-full text-sm">
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-line">
                <td className="px-4 py-3">{formatDate(item.entryDate)}</td>
                <td className="px-4 py-3">{item.type}</td>
                <td className="px-4 py-3">{item.category}</td>
                <td className="px-4 py-3">{formatMoney(item.amount)}</td>
                <td className="px-4 py-3 text-muted">{item.published ? "Public" : "Draft"}</td>
                <td className="px-4 py-3 text-right">
                  <a href={`/admin/finance?id=${item.id}`} className="mr-4 font-semibold text-navy">Edit</a>
                  <DeleteButton action={deleteFinance.bind(null, item.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
