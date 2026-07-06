import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }
  const userId = (session.user as any).id as string;

  const license = await prisma.license.findUnique({ where: { id: params.id } });
  if (!license || license.userId !== userId) {
    return NextResponse.json({ message: "License not found." }, { status: 404 });
  }

  const body = await req.json().catch(() => ({}));
  const hwidId = body?.hwidId as string | undefined;

  if (hwidId) {
    await prisma.hwid.delete({ where: { id: hwidId } }).catch(() => null);
  }

  await prisma.auditLog.create({
    data: { userId, action: "LICENSE_HWID_DEACTIVATED", metadata: { licenseId: license.id, hwidId } },
  });

  return NextResponse.json({ ok: true });
}
