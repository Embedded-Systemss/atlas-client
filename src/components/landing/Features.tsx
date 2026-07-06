"use client";

import { motion } from "framer-motion";
import { Gauge, RefreshCw, ShieldCheck, Gem, Cpu, MousePointerClick } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Gauge,
    title: "High Performance",
    description: "Engineered for minimal overhead so your frame rate stays smooth under load.",
  },
  {
    icon: RefreshCw,
    title: "Frequently Updated",
    description: "New modules and fixes ship on a regular cadence — no waiting weeks for support.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Authentication",
    description: "HWID-locked licensing, 2FA-ready accounts, and encrypted sessions throughout.",
  },
  {
    icon: Gem,
    title: "Premium Experience",
    description: "A polished dashboard, real-time status, and a client UI built for clarity.",
  },
  {
    icon: Cpu,
    title: "Optimized Performance",
    description: "Every module is profiled and tuned so nothing feels bloated or laggy.",
  },
  {
    icon: MousePointerClick,
    title: "Easy Installation",
    description: "One-click download and login — you're up and running in under a minute.",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Built for players who expect more</h2>
          <p className="mt-4 text-muted-foreground">
            Every part of Atlas Client is designed around speed, reliability, and a premium feel.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card className="glass h-full transition-transform hover:-translate-y-1 hover:border-primary/40">
                <CardContent className="pt-6">
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <feature.icon className="h-5.5 w-5.5" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
