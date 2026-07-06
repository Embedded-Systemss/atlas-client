import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const userId = (session.user as any).id as string;

  // Ownership check: never let a user reset a license that isn't theirs,
  // even if they guess another license's id.
  const license = await prisma.license.findUnique({ where: { id: params.id } });
  if (!license || license.userId !== userId) {
    return NextResponse.json({ message: "License not found." }, { status: 404 });
  }

  await prisma.hwid.deleteMany({ where: { licenseId: license.id } });
  await prisma.auditLog.create({
    data: { userId, action: "LICENSE_HWID_RESET", metadata: { licenseId: license.id } },
  });

  return NextResponse.json({ ok: true });
}
