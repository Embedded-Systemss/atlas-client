import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createHash } from "crypto";
import { prisma } from "@/lib/prisma";

const schema = z.object({ hwid: z.string().min(8), label: z.string().optional() });

/**
 * Called by the Atlas Client desktop app on login, not by the browser dashboard.
 * The client sends a raw hardware fingerprint; we hash it before storing so
 * the raw value never sits in the database.
 */
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const license = await prisma.license.findUnique({ where: { id: params.id }, include: { hwids: true } });
  if (!license) {
    return NextResponse.json({ message: "License not found." }, { status: 404 });
  }
  if (license.status !== "ACTIVE") {
    return NextResponse.json({ message: `License is ${license.status.toLowerCase()}.` }, { status: 403 });
  }
  if (license.expiresAt && license.expiresAt < new Date()) {
    return NextResponse.json({ message: "License has expired." }, { status: 403 });
  }

  const hwidHash = createHash("sha256").update(parsed.data.hwid).digest("hex");
  const existing = license.hwids.find((h) => h.hwidHash === hwidHash);

  if (existing) {
    await prisma.hwid.update({ where: { id: existing.id }, data: { lastSeenAt: new Date() } });
    return NextResponse.json({ ok: true, status: "already_activated" });
  }

  if (license.hwids.length >= license.maxHwids) {
    return NextResponse.json({ message: "HWID slot limit reached. Reset from your dashboard." }, { status: 403 });
  }

  await prisma.hwid.create({
    data: { licenseId: license.id, hwidHash, label: parsed.data.label },
  });

  return NextResponse.json({ ok: true, status: "activated" });
}
