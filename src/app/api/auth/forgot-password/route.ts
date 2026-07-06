import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({ email: z.string().email() });

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: true }); // Don't leak validation details either
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });

  // Always respond 200 regardless of whether the user exists, to prevent
  // account enumeration via this endpoint.
  if (user) {
    const token = randomBytes(32).toString("hex");
    await prisma.passwordResetToken.create({
      data: {
        email: user.email,
        token,
        expires: new Date(Date.now() + 60 * 60 * 1000),
      },
    });
    // TODO: email the reset link: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${token}`
  }

  return NextResponse.json({ ok: true });
}
