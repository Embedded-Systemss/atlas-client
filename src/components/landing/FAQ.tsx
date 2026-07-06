"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How does HWID protection work?",
    a: "Each license is bound to a limited number of hardware fingerprints. You can reset your HWID from the dashboard if you upgrade your PC or switch devices.",
  },
  {
    q: "Can I switch between plans?",
    a: "Yes — you can upgrade or downgrade at any time from the Billing section of your dashboard. Changes are prorated automatically via Stripe.",
  },
  {
    q: "What payment methods are supported?",
    a: "We accept all major cards, Apple Pay, and Google Pay through Stripe's secure checkout.",
  },
  {
    q: "Is there a refund policy?",
    a: "Reach out to support within 14 days of purchase and we'll take care of you — see our Terms for full details.",
  },
  {
    q: "How often do modules get updated?",
    a: "Our team ships updates on a rolling basis. You'll see changelogs in the Downloads tab as soon as a new version lands.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Frequently asked questions</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={faq.q} className="glass overflow-hidden rounded-lg">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-medium">{faq.q}</span>
                <ChevronDown
                  className={cn("h-4 w-4 shrink-0 text-muted-foreground transition-transform", open === i && "rotate-180")}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="px-5 pb-5 text-sm text-muted-foreground">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
