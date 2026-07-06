import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }
  const userId = (session.user as any).id as string;

  // Cascading deletes are defined in the Prisma schema for related records
  // (licenses, sessions, payments, etc).
  await prisma.user.delete({ where: { id: userId } });

  return NextResponse.json({ ok: true });
}
