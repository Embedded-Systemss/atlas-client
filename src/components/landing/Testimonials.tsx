"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

// NOTE: Replace with real, consented user reviews before launch.
const testimonials = [
  {
    name: "Jordan M.",
    handle: "@jordanplays",
    quote:
      "Setup took two minutes and everything just worked. The dashboard alone feels more polished than most paid tools I've used.",
    rating: 5,
  },
  {
    name: "Casey R.",
    handle: "@caseyr",
    quote:
      "Support answered within the hour when I had an HWID reset question. Genuinely impressed with the responsiveness.",
    rating: 5,
  },
  {
    name: "Alex T.",
    handle: "@alextplays",
    quote:
      "Performance is smooth and updates roll out constantly. Worth the lifetime plan for anyone serious about this.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">What players are saying</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.handle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="glass h-full">
                <CardContent className="pt-6">
                  <div className="mb-3 flex gap-1">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="mb-6 text-sm text-muted-foreground">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-xs font-bold text-background">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.handle}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
