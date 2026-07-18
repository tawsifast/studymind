"use client";

import { motion } from "framer-motion";
import { CATEGORIES } from "@/data/home.data";
import { cn } from "@/lib/utils";
import type { CategoryItem } from "@/types/home.types";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

function CategoryCard({ category }: { category: CategoryItem }) {
  return (
    <motion.button
      variants={item}
      type="button"
      className={cn(
        "group flex flex-col items-center gap-3 rounded-2xl border bg-gradient-to-br p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
        category.color
      )}
    >
      <span className="text-3xl">{category.icon}</span>
      <div>
        <p className="text-sm font-semibold text-foreground">{category.name}</p>
        <p className="mt-0.5 text-xs text-foreground/50">
          {category.count} plans
        </p>
      </div>
    </motion.button>
  );
}

export function CategoriesSection() {
  return (
    <section
      id="categories"
      className="bg-accent/30 py-20 sm:py-28"
      aria-labelledby="categories-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Categories
          </p>
          <h2
            id="categories-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Every subject, every goal
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-foreground/60">
            From competitive exams to creative skills — find the perfect
            structured plan for your learning journey.
          </p>
        </div>

        <motion.div
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
