import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import { PLANS } from "@/lib/stripe";
import { BillingActions } from "./BillingActions";

export default async function BillingPage() {
  const session = await auth();
  const userId = (session!.user as any).id as string;

  const [subscription, invoices] = await Promise.all([
    prisma.subscription.findFirst({ where: { userId }, orderBy: { createdAt: "desc" } }),
    prisma.invoice.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: 12 }),
  ]);

  const currentPlan = subscription?.plan ?? "FREE";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Billing</h1>
        <p className="text-muted-foreground">Manage your subscription and view payment history.</p>
      </div>

      <Card className="glass">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Current Plan — {PLANS[currentPlan as keyof typeof PLANS].name}</CardTitle>
          <Badge variant={subscription?.status === "ACTIVE" ? "success" : "secondary"}>
            {subscription?.status ?? "No active subscription"}
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          {subscription?.currentPeriodEnd && (
            <p className="text-sm text-muted-foreground">
              {subscription.cancelAtPeriodEnd ? "Cancels" : "Renews"} on{" "}
              {formatDate(subscription.currentPeriodEnd)}
            </p>
          )}
          <BillingActions currentPlan={currentPlan} cancelAtPeriodEnd={subscription?.cancelAtPeriodEnd ?? false} />
        </CardContent>
      </Card>

      <Card className="glass">
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          {invoices.length === 0 ? (
            <p className="text-sm text-muted-foreground">No invoices yet.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-left text-muted-foreground">
                <tr>
                  <th className="pb-2 font-normal">Date</th>
                  <th className="pb-2 font-normal">Amount</th>
                  <th className="pb-2 font-normal">Status</th>
                  <th className="pb-2 font-normal"></th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-t border-border/40">
                    <td className="py-2">{formatDate(inv.createdAt)}</td>
                    <td className="py-2">{formatCurrency(inv.amountCents, inv.currency.toUpperCase())}</td>
                    <td className="py-2">
                      <Badge variant={inv.status === "paid" ? "success" : "secondary"}>{inv.status}</Badge>
                    </td>
                    <td className="py-2 text-right">
                      {inv.pdfUrl && (
                        <Button size="sm" variant="ghost" asChild>
                          <a href={inv.pdfUrl} target="_blank" rel="noreferrer">
                            View
                          </a>
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
