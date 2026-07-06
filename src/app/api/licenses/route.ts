import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generateLicenseKey } from "@/lib/utils";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }
  const userId = (session.user as any).id as string;

  const licenses = await prisma.license.findMany({
    where: { userId },
    include: { hwids: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ licenses });
}

const createSchema = z.object({
  userId: z.string(),
  plan: z.enum(["FREE", "MONTHLY", "LIFETIME"]),
  maxHwids: z.number().int().min(1).max(10).default(1),
});

// Admin-only: manually create a license key (e.g. after a manual payment or promo).
export async function POST(req: NextRequest) {
  const session = await auth();
  if ((session?.user as any)?.role !== "ADMIN") {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid input." }, { status: 400 });
  }

  const license = await prisma.license.create({
    data: {
      userId: parsed.data.userId,
      plan: parsed.data.plan,
      maxHwids: parsed.data.maxHwids,
      key: generateLicenseKey(),
    },
  });

  await prisma.auditLog.create({
    data: {
      userId: (session!.user as any).id,
      action: "ADMIN_LICENSE_CREATED",
      metadata: { licenseId: license.id, targetUserId: parsed.data.userId },
    },
  });

  return NextResponse.json({ license });
}
