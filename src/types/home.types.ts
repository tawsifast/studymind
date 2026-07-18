// ─── Navbar Types ─────────────────────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}

// ─── Hero Types ────────────────────────────────────────────────────────────────
export interface HeroStat {
  value: string;
  label: string;
}

// ─── Study Plan Types ──────────────────────────────────────────────────────────
export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface StudyPlanCard {
  id: string;
  title: string;
  category: string;
  duration: string;
  topics: number;
  difficulty: Difficulty;
  rating: number;
  students: number;
  emoji: string;
  badge?: string;
}

// ─── Category Types ────────────────────────────────────────────────────────────
export interface CategoryItem {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
}

// ─── Feature Types ─────────────────────────────────────────────────────────────
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

// ─── Statistics Types ──────────────────────────────────────────────────────────
export interface Statistic {
  id: string;
  value: string;
  suffix: string;
  label: string;
  description: string;
}

// ─── Testimonial Types ─────────────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  plan: string;
}

// ─── FAQ Types ─────────────────────────────────────────────────────────────────
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// ─── Footer Types ──────────────────────────────────────────────────────────────
export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}
