"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/home.data";
import { cn } from "@/lib/utils";
import type { FAQItem } from "@/types/home.types";

function FAQAccordion({ item }: { item: FAQItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={cn(
        "rounded-xl border transition-colors duration-200",
        open ? "border-indigo-500/30 bg-indigo-500/5" : "border-border bg-card"
      )}
    >
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-foreground">{item.question}</span>
        <span className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors",
          open ? "bg-indigo-500 text-white" : "bg-accent text-foreground/60"
        )}>
          {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-foreground/60">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQSection() {
  return (
    <section
      id="faq"
      className="py-20 sm:py-28"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Got questions? We&apos;ve got answers.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-foreground/60">
            Everything you need to know about StudyMind AI.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => (
            <FAQAccordion key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
