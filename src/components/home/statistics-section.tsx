"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { STATISTICS } from "@/data/home.data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function StatisticsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-indigo-950/60 via-background to-violet-950/40 py-20 sm:py-28"
      aria-labelledby="stats-heading"
    >
      {/* Decorative orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-0 h-72 w-72 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-72 w-72 translate-y-1/2 rounded-full bg-violet-500/10 blur-3xl" />
      </div>

      {/* Grid dot pattern */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #a5b4fc 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            By the numbers
          </p>
          <h2
            id="stats-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Trusted by learners worldwide
          </h2>
        </div>

        <motion.div
          ref={ref}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
        >
          {STATISTICS.map((stat) => (
            <motion.div
              key={stat.id}
              variants={item}
              className="flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm"
            >
              <p className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                <span className="bg-gradient-to-r from-indigo-300 to-violet-300 bg-clip-text text-transparent">
                  {stat.value}
                </span>
                <span className="text-indigo-400">{stat.suffix}</span>
              </p>
              <p className="text-base font-semibold text-foreground">{stat.label}</p>
              <p className="text-sm text-foreground/50">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
