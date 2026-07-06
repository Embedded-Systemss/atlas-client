import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export default function TermsPage() {
  return (
    <main>
      <Navbar />
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <h1 className="mb-8 text-3xl font-bold">Terms of Service</h1>
        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>
            These Terms of Service ("Terms") govern your access to and use of Atlas Client. By
            creating an account or purchasing a subscription, you agree to these Terms. Replace
            this placeholder copy with terms reviewed by your legal counsel before launch.
          </p>
          <h2 className="text-lg font-semibold text-foreground">1. Accounts</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials
            and for all activity under your account.
          </p>
          <h2 className="text-lg font-semibold text-foreground">2. Subscriptions & Payments</h2>
          <p>
            Monthly subscriptions renew automatically until canceled. Lifetime purchases are a
            one-time payment covering the license as described at time of purchase.
          </p>
          <h2 className="text-lg font-semibold text-foreground">3. Acceptable Use</h2>
          <p>
            You agree not to misuse the service, attempt to circumvent licensing controls, or
            resell access without authorization.
          </p>
          <h2 className="text-lg font-semibold text-foreground">4. Termination</h2>
          <p>We may suspend or terminate accounts that violate these Terms.</p>
          <p>
            Questions? <Link href="/contact" className="text-primary hover:underline">Contact us</Link>.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
