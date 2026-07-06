import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

const schema = z.object({ banned: z.boolean(), reason: z.string().optional() });

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid input." }, { status: 400 });
  }

  await prisma.user.update({
    where: { id: params.id },
    data: { banned: parsed.data.banned, banReason: parsed.data.reason },
  });

  await prisma.auditLog.create({
    data: {
      userId: (session.user as any).id,
      action: parsed.data.banned ? "ADMIN_USER_BANNED" : "ADMIN_USER_UNBANNED",
      metadata: { targetUserId: params.id },
    },
  });

  return NextResponse.json({ ok: true });
}
