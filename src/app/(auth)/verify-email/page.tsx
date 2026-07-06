"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MailCheck, Loader2, XCircle } from "lucide-react";

export default function VerifyEmailPage() {
  const params = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<"pending" | "success" | "error" | "idle">(
    token ? "pending" : "idle"
  );

  useEffect(() => {
    if (!token) return;
    fetch(`/api/auth/verify-email?token=${token}`)
      .then((res) => setStatus(res.ok ? "success" : "error"))
      .catch(() => setStatus("error"));
  }, [token]);

  if (status === "idle") {
    return (
      <div className="text-center">
        <MailCheck className="mx-auto mb-4 h-10 w-10 text-primary" />
        <h1 className="mb-2 text-xl font-bold">Verify your email</h1>
        <p className="text-sm text-muted-foreground">
          We've sent a verification link to your inbox. Click it to activate your account.
        </p>
      </div>
    );
  }

  if (status === "pending") {
    return (
      <div className="text-center">
        <Loader2 className="mx-auto mb-4 h-10 w-10 animate-spin text-primary" />
        <p className="text-sm text-muted-foreground">Verifying your email...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="text-center">
        <XCircle className="mx-auto mb-4 h-10 w-10 text-destructive" />
        <h1 className="mb-2 text-xl font-bold">Verification failed</h1>
        <p className="text-sm text-muted-foreground">This link is invalid or has expired.</p>
      </div>
    );
  }

  return (
    <div className="text-center">
      <MailCheck className="mx-auto mb-4 h-10 w-10 text-primary" />
      <h1 className="mb-2 text-xl font-bold">Email verified</h1>
      <p className="mb-6 text-sm text-muted-foreground">Your account is now active.</p>
      <Link href="/login" className="text-sm text-primary hover:underline">
        Continue to log in
      </Link>
    </div>
  );
}
