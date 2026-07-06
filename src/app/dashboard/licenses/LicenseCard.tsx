"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, RefreshCw, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

type LicenseCardProps = {
  license: {
    id: string;
    key: string;
    plan: string;
    status: string;
    expiresAt: string | null;
    maxHwids: number;
    hwids: { id: string; label: string | null; lastSeenAt: string }[];
  };
};

export function LicenseCard({ license }: LicenseCardProps) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(license.key);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function handleResetHwid() {
    setLoading(true);
    await fetch(`/api/licenses/${license.id}/reset-hwid`, { method: "POST" });
    setLoading(false);
    router.refresh();
  }

  return (
    <Card className="glass">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="font-mono text-base">{license.key}</CardTitle>
        <Badge variant={license.status === "ACTIVE" ? "success" : "destructive"}>{license.status}</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
          <div>
            <p className="text-xs text-muted-foreground">Plan</p>
            <p className="font-medium">{license.plan}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Expiry</p>
            <p className="font-medium">{license.expiresAt ? formatDate(license.expiresAt) : "Never"}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">HWID Slots</p>
            <p className="font-medium">{license.hwids.length} / {license.maxHwids}</p>
          </div>
        </div>

        {license.hwids.length > 0 && (
          <div className="rounded-md border border-border/40 p-3">
            <p className="mb-2 text-xs font-medium text-muted-foreground">Bound Devices</p>
            <ul className="space-y-1 text-sm">
              {license.hwids.map((h) => (
                <li key={h.id} className="flex justify-between text-muted-foreground">
                  <span>{h.label ?? "Unnamed device"}</span>
                  <span>{formatDate(h.lastSeenAt)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex gap-3">
          <Button size="sm" variant="outline" onClick={handleCopy}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy Key"}
          </Button>
          <Button size="sm" variant="outline" onClick={handleResetHwid} disabled={loading}>
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Reset HWID
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
