import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { LicenseCard } from "./LicenseCard";

export default async function LicensesPage() {
  const session = await auth();
  const userId = (session!.user as any).id as string;

  const licenses = await prisma.license.findMany({
    where: { userId },
    include: { hwids: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Licenses</h1>
        <p className="text-muted-foreground">Manage your license keys and hardware locks.</p>
      </div>

      <div className="space-y-4">
        {licenses.map((license) => (
          <LicenseCard
            key={license.id}
            license={{
              id: license.id,
              key: license.key,
              plan: license.plan,
              status: license.status,
              expiresAt: license.expiresAt?.toISOString() ?? null,
              maxHwids: license.maxHwids,
              hwids: license.hwids.map((h) => ({ id: h.id, label: h.label, lastSeenAt: h.lastSeenAt.toISOString() })),
            }}
          />
        ))}
      </div>
    </div>
  );
}
