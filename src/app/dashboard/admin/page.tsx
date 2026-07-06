import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/StatCard";
import { Users, KeyRound, PoundSterling, Download } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { AdminUserTable } from "./AdminUserTable";

export default async function AdminPage() {
  const session = await auth();
  if ((session?.user as any)?.role !== "ADMIN") {
    redirect("/dashboard");
  }

  const [userCount, licenseCount, downloadCount, revenue, users] = await Promise.all([
    prisma.user.count(),
    prisma.license.count(),
    prisma.download.count(),
    prisma.payment.aggregate({ _sum: { amountCents: true }, where: { status: "succeeded" } }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 25,
      select: { id: true, username: true, email: true, role: true, banned: true, createdAt: true },
    }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <p className="text-muted-foreground">Manage users, licenses, and view platform analytics.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Users" value={String(userCount)} icon={Users} />
        <StatCard label="Total Licenses" value={String(licenseCount)} icon={KeyRound} accent="accent" />
        <StatCard label="Total Downloads" value={String(downloadCount)} icon={Download} />
        <StatCard
          label="Total Revenue"
          value={formatCurrency(revenue._sum.amountCents ?? 0)}
          icon={PoundSterling}
          accent="destructive"
        />
      </div>

      <Card className="glass">
        <CardHeader>
          <CardTitle>Recent Users</CardTitle>
        </CardHeader>
        <CardContent>
          <AdminUserTable
            users={users.map((u) => ({ ...u, createdAt: u.createdAt.toISOString() }))}
          />
        </CardContent>
      </Card>
    </div>
  );
}
