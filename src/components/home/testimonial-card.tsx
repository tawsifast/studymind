import { Star } from "lucide-react";
import type { Testimonial } from "@/types/home.types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/10">
      {/* Stars */}
      <div className="flex gap-0.5" aria-label={`${testimonial.rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-amber-400 text-amber-400"
            aria-hidden
          />
        ))}
      </div>

      {/* Quote */}
      <blockquote>
        <p className="text-sm leading-relaxed text-foreground/80">
          &ldquo;{testimonial.content}&rdquo;
        </p>
      </blockquote>

      {/* Plan chip */}
      <span className="inline-flex w-fit items-center rounded-full bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
        {testimonial.plan}
      </span>

      {/* Author */}
      <div className="flex items-center gap-3 border-t border-border pt-4">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white"
          aria-hidden
        >
          {testimonial.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{testimonial.name}</p>
          <p className="text-xs text-foreground/50">{testimonial.role}</p>
        </div>
      </div>
    </article>
  );
}
