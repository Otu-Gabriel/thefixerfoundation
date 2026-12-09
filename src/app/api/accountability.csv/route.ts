import { formatDate } from "@/lib/format";
import { prisma } from "@/lib/prisma";

function cell(value: string | number | boolean) {
  const text = String(value).replaceAll('"', '""');
  return `"${text}"`;
}

export async function GET(request: Request) {
  const year = Number(new URL(request.url).searchParams.get("year")) || new Date().getUTCFullYear();
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year + 1, 0, 1));
  const entries = await prisma.financeEntry.findMany({
    where: { published: true, entryDate: { gte: start, lt: end } },
    orderBy: { entryDate: "asc" },
  });
  const lines = [
    "date,type,category,amount_ghs,description,reference",
    ...entries.map((entry) =>
      [
        cell(formatDate(entry.entryDate)),
        cell(entry.type),
        cell(entry.category),
        cell((entry.amount / 100).toFixed(2)),
        cell(entry.description),
        cell(entry.reference),
      ].join(","),
    ),
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="fixer-accounts-${year}.csv"`,
    },
  });
}
