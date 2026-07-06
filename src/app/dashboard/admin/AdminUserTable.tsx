"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

type AdminUser = {
  id: string;
  username: string;
  email: string;
  role: string;
  banned: boolean;
  createdAt: string;
};

export function AdminUserTable({ users }: { users: AdminUser[] }) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  async function toggleBan(userId: string, banned: boolean) {
    setLoadingId(userId);
    await fetch(`/api/admin/users/${userId}/ban`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ banned: !banned }),
    });
    setLoadingId(null);
    router.refresh();
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-muted-foreground">
          <tr>
            <th className="pb-2 font-normal">Username</th>
            <th className="pb-2 font-normal">Email</th>
            <th className="pb-2 font-normal">Role</th>
            <th className="pb-2 font-normal">Joined</th>
            <th className="pb-2 font-normal">Status</th>
            <th className="pb-2 font-normal"></th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-t border-border/40">
              <td className="py-2 font-medium">{u.username}</td>
              <td className="py-2 text-muted-foreground">{u.email}</td>
              <td className="py-2">
                <Badge variant="outline">{u.role}</Badge>
              </td>
              <td className="py-2 text-muted-foreground">{formatDate(u.createdAt)}</td>
              <td className="py-2">
                <Badge variant={u.banned ? "destructive" : "success"}>{u.banned ? "Banned" : "Active"}</Badge>
              </td>
              <td className="py-2 text-right">
                <Button
                  size="sm"
                  variant={u.banned ? "outline" : "destructive"}
                  disabled={loadingId === u.id}
                  onClick={() => toggleBan(u.id, u.banned)}
                >
                  {u.banned ? "Unban" : "Ban"}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
