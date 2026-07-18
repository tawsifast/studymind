import { Star, Clock, BookOpen, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StudyPlanCard, Difficulty } from "@/types/home.types";

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  Beginner: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20",
  Intermediate: "bg-amber-500/10 text-amber-400 ring-amber-500/20",
  Advanced: "bg-rose-500/10 text-rose-400 ring-rose-500/20",
};

const BADGE_STYLES: Record<string, string> = {
  Trending: "bg-indigo-500/10 text-indigo-400",
  Popular: "bg-violet-500/10 text-violet-400",
  New: "bg-emerald-500/10 text-emerald-400",
};

interface PlanCardProps {
  plan: StudyPlanCard;
}

export function PlanCard({ plan }: PlanCardProps) {
  return (
    <article className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/10">
      {/* Badge */}
      {plan.badge && (
        <span
          className={cn(
            "absolute right-4 top-4 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset",
            BADGE_STYLES[plan.badge] ?? "bg-muted text-muted-foreground"
          )}
        >
          {plan.badge}
        </span>
      )}

      {/* Icon + Category */}
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-accent text-2xl">
          {plan.emoji}
        </div>
        <div>
          <span className="text-xs font-medium text-foreground/50">
            {plan.category}
          </span>
          <h3 className="mt-0.5 text-sm font-semibold leading-snug text-foreground line-clamp-2 pr-16">
            {plan.title}
          </h3>
        </div>
      </div>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/50">
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {plan.duration}
        </span>
        <span className="flex items-center gap-1">
          <BookOpen className="h-3.5 w-3.5" />
          {plan.topics} topics
        </span>
        <span className="flex items-center gap-1">
          <Users className="h-3.5 w-3.5" />
          {plan.students.toLocaleString()}
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border pt-3">
        <span
          className={cn(
            "rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
            DIFFICULTY_STYLES[plan.difficulty]
          )}
        >
          {plan.difficulty}
        </span>
        <span className="flex items-center gap-1 text-xs font-semibold text-amber-400">
          <Star className="h-3.5 w-3.5 fill-current" />
          {plan.rating}
        </span>
      </div>
    </article>
  );
}
