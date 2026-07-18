"use client";

import { motion } from "framer-motion";
import { FEATURES } from "@/data/home.data";
import type { Feature } from "@/types/home.types";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <motion.div
      variants={item}
      className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/5"
    >
      {/* Subtle hover gradient overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-accent text-2xl">
        {feature.icon}
      </div>
      <div>
        <h3 className="text-base font-semibold text-foreground">{feature.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground/60">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}

export function WhyChooseSection() {
  return (
    <section
      id="features"
      className="py-20 sm:py-28"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Why StudyMind
          </p>
          <h2
            id="features-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Built for serious learners
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-foreground/60">
            Every feature is designed to maximize retention, reduce wasted study
            time, and keep you on track toward your goals.
          </p>
        </div>

        <motion.div
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {FEATURES.map((f) => (
            <FeatureCard key={f.id} feature={f} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
