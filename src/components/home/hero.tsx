"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import { motion } from "framer-motion";
import { HERO_STATS } from "@/data/home.data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export function Hero() {
  return (
    <section
      className="relative overflow-hidden pb-20 pt-36 sm:pt-44"
      aria-labelledby="hero-heading"
    >
      {/* Background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute right-0 top-1/2 h-[400px] w-[400px] -translate-y-1/2 rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-blue-500/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
              <Sparkles className="h-3 w-3" />
              AI-Powered Learning Platform
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.1}
          >
            Learn Smarter.{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              Retain More.
            </span>{" "}
            Achieve Faster.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className="mt-6 max-w-2xl text-lg leading-8 text-foreground/60"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.2}
          >
            StudyMind AI builds your personalized study roadmap in seconds.
            Powered by AI and backed by cognitive science, it adapts to how{" "}
            <em className="not-italic font-medium text-foreground/80">you</em>{" "}
            learn best.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.3}
          >
            <Link
              href="/register"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-all hover:from-indigo-600 hover:to-violet-700 hover:shadow-indigo-500/50 hover:-translate-y-0.5"
            >
              Start for free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-2.5 rounded-xl border border-border px-7 py-3.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600">
                <Play className="h-3 w-3 fill-white text-white" />
              </span>
              Watch demo
            </button>
          </motion.div>

          {/* Trust text */}
          <motion.p
            className="mt-5 text-xs text-foreground/40"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.35}
          >
            No credit card required · Free plan available · Cancel anytime
          </motion.p>

          {/* Stats strip */}
          <motion.div
            className="mt-16 grid grid-cols-3 gap-4 divide-x divide-border rounded-2xl border border-border bg-accent/40 px-4 py-6 backdrop-blur-sm sm:gap-8 sm:px-10"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.45}
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1 px-2 sm:px-4">
                <span className="text-2xl font-bold sm:text-3xl bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="text-xs text-foreground/50 sm:text-sm">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
