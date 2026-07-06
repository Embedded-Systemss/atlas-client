"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Download,
  KeyRound,
  Puzzle,
  UserCircle,
  CreditCard,
  ShieldAlert,
  Zap,
  LogOut,
} from "lucide-react";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/downloads", label: "Downloads", icon: Download },
  { href: "/dashboard/licenses", label: "Licenses", icon: KeyRound },
  { href: "/dashboard/modules", label: "Modules", icon: Puzzle },
  { href: "/dashboard/account", label: "Account", icon: UserCircle },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
];

export function Sidebar({ isAdmin }: { isAdmin?: boolean }) {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border/40 bg-background/80 backdrop-blur-xl lg:flex">
      <div className="flex h-16 items-center gap-2 border-b border-border/40 px-6">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-primary to-accent">
          <Zap className="h-4 w-4 text-background" />
        </div>
        <span className="font-bold">Atlas Client</span>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              )}
            >
              <item.icon className="h-4.5 w-4.5" />
              {item.label}
            </Link>
          );
        })}

        {isAdmin && (
          <Link
            href="/dashboard/admin"
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors",
              pathname === "/dashboard/admin"
                ? "bg-destructive/10 text-destructive"
                : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
            )}
          >
            <ShieldAlert className="h-4.5 w-4.5" />
            Admin Panel
          </Link>
        )}
      </nav>

      <div className="border-t border-border/40 p-4">
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
        >
          <LogOut className="h-4.5 w-4.5" />
          Log out
        </button>
      </div>
    </aside>
  );
}
