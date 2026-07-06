import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-guard";

export async function GET() {
  const session = await requireAdmin();
  if (!session) {
    return NextResponse.json({ message: "Forbidden." }, { status: 403 });
  }

  const since = new Date(Date.now() - 30 * 86400000);

  const [payments, downloads] = await Promise.all([
    prisma.payment.findMany({
      where: { createdAt: { gte: since }, status: "succeeded" },
      select: { amountCents: true, createdAt: true },
    }),
    prisma.download.findMany({
      where: { createdAt: { gte: since } },
      select: { createdAt: true },
    }),
  ]);

  // Bucket by day for simple line/bar chart rendering on the client
  const revenueByDay: Record<string, number> = {};
  const downloadsByDay: Record<string, number> = {};

  for (const p of payments) {
    const day = p.createdAt.toISOString().slice(0, 10);
    revenueByDay[day] = (revenueByDay[day] ?? 0) + p.amountCents;
  }
  for (const d of downloads) {
    const day = d.createdAt.toISOString().slice(0, 10);
    downloadsByDay[day] = (downloadsByDay[day] ?? 0) + 1;
  }

  return NextResponse.json({ revenueByDay, downloadsByDay });
}
