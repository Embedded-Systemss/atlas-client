import Link from "next/link";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export default function PrivacyPage() {
  return (
    <main>
      <Navbar />
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <h1 className="mb-8 text-3xl font-bold">Privacy Policy</h1>
        <div className="space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>
            This Privacy Policy describes how Atlas Client collects, uses, and protects your
            information. Replace this placeholder with a policy reviewed by legal counsel,
            covering your specific data flows before launch.
          </p>
          <h2 className="text-lg font-semibold text-foreground">Data We Collect</h2>
          <p>
            Account details (email, username), payment metadata via Stripe, hashed hardware
            identifiers for license enforcement, and usage logs for security and support.
          </p>
          <h2 className="text-lg font-semibold text-foreground">How We Use It</h2>
          <p>To provide the service, process payments, prevent fraud, and communicate with you.</p>
          <h2 className="text-lg font-semibold text-foreground">Your Rights</h2>
          <p>
            You can request account deletion at any time from your Account settings, or by{" "}
            <Link href="/contact" className="text-primary hover:underline">contacting us</Link>.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
