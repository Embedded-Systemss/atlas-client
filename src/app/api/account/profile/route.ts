import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  username: z.string().min(3).max(24).regex(/^[a-zA-Z0-9_]+$/),
});

export async function PATCH(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid username." }, { status: 400 });
  }

  const conflict = await prisma.user.findUnique({ where: { username: parsed.data.username } });
  if (conflict && conflict.id !== (session.user as any).id) {
    return NextResponse.json({ message: "Username already taken." }, { status: 409 });
  }

  await prisma.user.update({
    where: { id: (session.user as any).id },
    data: { username: parsed.data.username },
  });

  return NextResponse.json({ ok: true });
}
