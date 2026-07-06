"use client";

import { motion } from "framer-motion";
import { UserPlus, CreditCard, DownloadCloud, LogIn, PartyPopper } from "lucide-react";

const steps = [
  { icon: UserPlus, title: "Create an account", description: "Sign up in seconds with email, Discord, or Google." },
  { icon: CreditCard, title: "Choose your plan", description: "Pick Free, Monthly, or Lifetime — whatever fits you best." },
  { icon: DownloadCloud, title: "Download Atlas Client", description: "Grab the latest release straight from your dashboard." },
  { icon: LogIn, title: "Login inside the client", description: "Authenticate with your license key and you're verified instantly." },
  { icon: PartyPopper, title: "Enjoy premium features", description: "Full access to every module, update, and support channel." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">How it works</h2>
          <p className="mt-4 text-muted-foreground">From sign-up to playing — five simple steps.</p>
        </div>

        <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent lg:block" />
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-background shadow-[0_0_25px_-6px] shadow-primary/60">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <span className="mb-1 text-xs font-semibold text-primary">STEP {i + 1}</span>
              <h3 className="mb-2 font-semibold">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
