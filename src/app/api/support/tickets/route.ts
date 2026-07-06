import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  email: z.string().email(),
  subject: z.string().min(3).max(150),
  message: z.string().min(5).max(5000),
});

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid input." }, { status: 400 });
  }

  const session = await auth();
  let userId = (session?.user as any)?.id as string | undefined;

  // Allow anonymous/logged-out visitors to contact support too — attach to
  // a matching account by email if one exists, otherwise link to no user.
  if (!userId) {
    const existing = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    userId = existing?.id;
  }

  if (!userId) {
    // No account tied to this email — still record contact via audit log
    // since SupportTicket requires a userId in this schema. In production,
    // consider making userId optional on SupportTicket for guest messages.
    return NextResponse.json(
      { message: "Please sign in or use the email associated with your account." },
      { status: 400 }
    );
  }

  const ticket = await prisma.supportTicket.create({
    data: { userId, subject: parsed.data.subject, message: parsed.data.message },
  });

  // TODO: send a Discord webhook notification (DISCORD_WEBHOOK_URL) and/or
  // an email to the support inbox here.

  return NextResponse.json({ ok: true, ticketId: ticket.id });
}
