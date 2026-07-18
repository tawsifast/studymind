"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PlanCard } from "./plan-card";
import { POPULAR_PLANS } from "@/data/home.data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function PopularPlansSection() {
  return (
    <section
      id="plans"
      className="py-20 sm:py-28"
      aria-labelledby="plans-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
              Study Plans
            </p>
            <h2
              id="plans-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              Popular this week
            </h2>
            <p className="mt-3 text-foreground/60">
              AI-structured study plans loved by thousands of learners worldwide.
            </p>
          </div>
          <button
            type="button"
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground/70 transition-colors hover:bg-accent hover:text-foreground"
          >
            Browse all plans
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Grid */}
        <motion.div
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {POPULAR_PLANS.map((plan) => (
            <motion.div key={plan.id} variants={item}>
              <PlanCard plan={plan} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
