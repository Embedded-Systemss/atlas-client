import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function POST(_req: Request, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  const licenses = await prisma.license.findMany({ where: { userId: params.id } });
  await prisma.hwid.deleteMany({ where: { licenseId: { in: licenses.map((l) => l.id) } } });

  await prisma.auditLog.create({
    data: {
      userId: (session.user as any).id,
      action: "ADMIN_HWID_RESET",
      metadata: { targetUserId: params.id },
    },
  });

  return NextResponse.json({ ok: true });
}
