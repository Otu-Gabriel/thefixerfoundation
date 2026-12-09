import { SessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function logAudit(user: SessionUser | null, action: string, entity: string, entityId: string | null, summary: string) {
  try {
    await prisma.auditLog.create({
      data: {
        userId: user?.id,
        action,
        entity,
        entityId,
        summary,
      },
    });
  } catch {
    // A failed audit row should not block the change the officer already made.
  }
}
