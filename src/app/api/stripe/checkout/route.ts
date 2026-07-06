import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { stripe, PLANS } from "@/lib/stripe";

const schema = z.object({ plan: z.enum(["MONTHLY", "LIFETIME"]), couponCode: z.string().optional() });

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid plan." }, { status: 400 });
  }

  const userId = (session.user as any).id as string;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    return NextResponse.json({ message: "User not found." }, { status: 404 });
  }

  const plan = PLANS[parsed.data.plan];
  if (!plan.priceId) {
    return NextResponse.json({ message: "This plan is not purchasable." }, { status: 400 });
  }

  // Find or create a Stripe customer for this user
  let existingSub = await prisma.subscription.findFirst({ where: { userId }, orderBy: { createdAt: "desc" } });
  let customerId = existingSub?.stripeCustomerId;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email,
      metadata: { userId },
    });
    customerId = customer.id;
  }

  let discounts: { coupon?: string }[] | undefined;
  if (parsed.data.couponCode) {
    const coupon = await prisma.couponCode.findUnique({ where: { code: parsed.data.couponCode } });
    if (coupon && (!coupon.expiresAt || coupon.expiresAt > new Date())) {
      discounts = [{ coupon: coupon.code }];
    }
  }

  const checkoutSession = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: parsed.data.plan === "MONTHLY" ? "subscription" : "payment",
    line_items: [{ price: plan.priceId, quantity: 1 }],
    discounts,
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing?canceled=true`,
    metadata: { userId, plan: parsed.data.plan },
  });

  return NextResponse.json({ url: checkoutSession.url });
}
