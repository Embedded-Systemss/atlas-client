import { KeyRound, Cpu, CalendarClock, Download } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();
  const userId = (session!.user as any).id as string;

  const [license, announcements] = await Promise.all([
    prisma.license.findFirst({ where: { userId }, include: { hwids: true }, orderBy: { createdAt: "desc" } }),
    prisma.announcement.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const daysRemaining = license?.expiresAt
    ? Math.max(0, Math.ceil((new Date(license.expiresAt).getTime() - Date.now()) / 86400000))
    : null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {session!.user?.name}</h1>
        <p className="text-muted-foreground">Here's what's happening with your account.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Plan" value={license?.plan ?? "FREE"} icon={KeyRound} />
        <StatCard
          label="HWID Status"
          value={`${license?.hwids.length ?? 0} / ${license?.maxHwids ?? 1}`}
          icon={Cpu}
          accent="accent"
        />
        <StatCard
          label="Days Remaining"
          value={daysRemaining === null ? "Unlimited" : String(daysRemaining)}
          icon={CalendarClock}
        />
        <StatCard label="License Status" value={license?.status ?? "ACTIVE"} icon={KeyRound} accent="destructive" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="glass lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Latest Release</CardTitle>
            <Badge variant="success">Up to date</Badge>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="font-medium">Download the newest build to your device.</p>
              <p className="text-sm text-muted-foreground">Includes the latest module updates and fixes.</p>
            </div>
            <Button asChild>
              <Link href="/dashboard/downloads">
                <Download className="h-4 w-4" /> Download
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="glass">
          <CardHeader>
            <CardTitle>Announcements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {announcements.length === 0 && (
              <p className="text-sm text-muted-foreground">No announcements yet.</p>
            )}
            {announcements.map((a) => (
              <div key={a.id} className="border-b border-border/40 pb-3 last:border-0 last:pb-0">
                <p className="text-sm font-medium">{a.title}</p>
                <p className="text-xs text-muted-foreground">{formatDate(a.createdAt)}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
