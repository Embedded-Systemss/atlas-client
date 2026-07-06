"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function BillingActions({
  currentPlan,
  cancelAtPeriodEnd,
}: {
  currentPlan: string;
  cancelAtPeriodEnd: boolean;
}) {
  const [loading, setLoading] = useState<string | null>(null);

  async function goToCheckout(plan: "MONTHLY" | "LIFETIME") {
    setLoading(plan);
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    const data = await res.json();
    setLoading(null);
    if (data.url) window.location.href = data.url;
  }

  async function openPortal() {
    setLoading("portal");
    const res = await fetch("/api/stripe/portal", { method: "POST" });
    const data = await res.json();
    setLoading(null);
    if (data.url) window.location.href = data.url;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {currentPlan !== "MONTHLY" && (
        <Button onClick={() => goToCheckout("MONTHLY")} disabled={loading === "MONTHLY"}>
          {loading === "MONTHLY" ? "Redirecting..." : "Upgrade to Monthly"}
        </Button>
      )}
      {currentPlan !== "LIFETIME" && (
        <Button onClick={() => goToCheckout("LIFETIME")} disabled={loading === "LIFETIME"} variant="outline">
          {loading === "LIFETIME" ? "Redirecting..." : "Upgrade to Lifetime"}
        </Button>
      )}
      <Button onClick={openPortal} variant="outline" disabled={loading === "portal"}>
        {loading === "portal" ? "Opening..." : "Manage Billing"}
      </Button>
      {cancelAtPeriodEnd && (
        <p className="w-full text-sm text-muted-foreground">
          Your subscription is set to cancel at the end of the current period.
        </p>
      )}
    </div>
  );
}
