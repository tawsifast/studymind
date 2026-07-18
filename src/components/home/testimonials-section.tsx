"use client";

import { motion } from "framer-motion";
import { TestimonialCard } from "./testimonial-card";
import { TESTIMONIALS } from "@/data/home.data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="bg-accent/30 py-20 sm:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Real learners, real results
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-foreground/60">
            Thousands of students have transformed their learning with StudyMind
            AI. Here&apos;s what they say.
          </p>
        </div>

        <motion.div
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {TESTIMONIALS.map((t) => (
            <motion.div key={t.id} variants={item}>
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
