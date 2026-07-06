import Link from "next/link";
import { Zap } from "lucide-react";
import { ParticleBackground } from "@/components/ParticleBackground";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-atlas-grid px-6 py-12">
      <ParticleBackground count={18} />
      <div className="relative z-10 w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-primary to-accent shadow-[0_0_20px_-2px] shadow-primary/70">
            <Zap className="h-4.5 w-4.5 text-background" />
          </div>
          <span className="text-lg font-bold tracking-tight">Atlas Client</span>
        </Link>
        <div className="glass rounded-lg p-8">{children}</div>
      </div>
    </div>
  );
}
