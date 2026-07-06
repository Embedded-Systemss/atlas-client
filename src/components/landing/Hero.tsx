"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ParticleBackground } from "@/components/ParticleBackground";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-atlas-grid pt-16">
      <ParticleBackground count={32} />

      {/* Ambient glow orbs */}
      <div className="absolute left-1/4 top-1/3 h-72 w-72 animate-pulse-glow rounded-full bg-primary/20 blur-[100px]" />
      <div className="absolute right-1/4 top-1/2 h-72 w-72 animate-pulse-glow rounded-full bg-accent/20 blur-[100px]" style={{ animationDelay: "1.5s" }} />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 px-4 py-1.5 text-xs text-muted-foreground"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Trusted by thousands of players worldwide
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-balance text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl"
        >
          Play at your
          <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            absolute peak
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground"
        >
          Atlas Client is a premium performance suite built for competitive players — secure,
          lightweight, and updated constantly so you're always ahead of the curve.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button size="lg" className="group" asChild>
            <Link href="/register">
              <Download className="h-5 w-5" />
              Download Atlas Client
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#pricing">View Pricing</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
