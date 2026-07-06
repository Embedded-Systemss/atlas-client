import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { generateLicenseKey } from "@/lib/utils";

// Stripe requires the raw request body to verify the webhook signature,
// so this route must NOT use the default JSON body parser.
export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ message: "Missing signature." }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch (err) {
    console.error("Stripe webhook signature verification failed:", err);
    return NextResponse.json({ message: "Invalid signature." }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const checkoutSession = event.data.object as Stripe.Checkout.Session;
      const userId = checkoutSession.metadata?.userId;
      const plan = checkoutSession.metadata?.plan as "MONTHLY" | "LIFETIME" | undefined;
      if (!userId || !plan) break;

      const maxHwids = plan === "LIFETIME" ? 3 : 2;
      const expiresAt = plan === "MONTHLY" ? new Date(Date.now() + 31 * 86400000) : null;

      await prisma.$transaction([
        prisma.subscription.upsert({
          where: { stripeSubscriptionId: (checkoutSession.subscription as string) ?? checkoutSession.id },
          create: {
            userId,
            stripeCustomerId: checkoutSession.customer as string,
            stripeSubscriptionId: (checkoutSession.subscription as string) ?? checkoutSession.id,
            plan,
            status: "ACTIVE",
            currentPeriodEnd: expiresAt ?? undefined,
          },
          update: { status: "ACTIVE", plan },
        }),
        prisma.license.updateMany({
          where: { userId },
          data: { plan, status: "ACTIVE", maxHwids, expiresAt },
        }),
        prisma.payment.create({
          data: {
            userId,
            stripePaymentId: checkoutSession.payment_intent as string | null,
            amountCents: checkoutSession.amount_total ?? 0,
            currency: checkoutSession.currency ?? "gbp",
            status: "succeeded",
            description: `${plan} plan purchase`,
          },
        }),
      ]);

      // Ensure the user has at least one license record to update
      const licenseCount = await prisma.license.count({ where: { userId } });
      if (licenseCount === 0) {
        await prisma.license.create({
          data: { userId, key: generateLicenseKey(), plan, maxHwids, expiresAt },
        });
      }
      break;
    }

    case "invoice.paid": {
      const invoice = event.data.object as Stripe.Invoice;
      const customerId = invoice.customer as string;
      const sub = await prisma.subscription.findFirst({ where: { stripeCustomerId: customerId } });
      if (sub) {
        await prisma.invoice.create({
          data: {
            userId: sub.userId,
            stripeInvoiceId: invoice.id,
            amountCents: invoice.amount_paid,
            currency: invoice.currency,
            status: "paid",
            pdfUrl: invoice.invoice_pdf ?? undefined,
          },
        });
      }
      break;
    }

    case "customer.subscription.updated": {
      const sub = event.data.object as Stripe.Subscription;
      await prisma.subscription.updateMany({
        where: { stripeSubscriptionId: sub.id },
        data: {
          status: sub.status === "active" ? "ACTIVE" : sub.status === "past_due" ? "PAST_DUE" : "CANCELED",
          cancelAtPeriodEnd: sub.cancel_at_period_end,
          currentPeriodEnd: new Date(sub.current_period_end * 1000),
        },
      });
      break;
    }

    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      const record = await prisma.subscription.findFirst({ where: { stripeSubscriptionId: sub.id } });
      if (record) {
        await prisma.$transaction([
          prisma.subscription.update({ where: { id: record.id }, data: { status: "EXPIRED" } }),
          prisma.license.updateMany({ where: { userId: record.userId }, data: { plan: "FREE", maxHwids: 1 } }),
        ]);
      }
      break;
    }

    default:
      break;
  }

  return NextResponse.json({ received: true });
}
