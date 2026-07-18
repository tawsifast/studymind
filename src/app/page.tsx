import type { Metadata } from "next";
import { Navbar } from "@/components/home/navbar";
import { Hero } from "@/components/home/hero";
import { PopularPlansSection } from "@/components/home/popular-plans-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { StatisticsSection } from "@/components/home/statistics-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FAQSection } from "@/components/home/faq-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { Footer } from "@/components/home/footer";

export const metadata: Metadata = {
  title: "StudyMind AI – Smart Study Plans Powered by AI",
  description:
    "Build personalized AI study plans, track your progress with spaced repetition, and learn 3x faster. Join 50,000+ learners achieving their goals with StudyMind AI.",
  keywords: [
    "AI study planner",
    "personalized learning",
    "spaced repetition",
    "study app",
    "IELTS preparation",
    "exam preparation",
  ],
  openGraph: {
    title: "StudyMind AI – Smart Study Plans Powered by AI",
    description:
      "Build personalized AI study plans and learn 3x faster. Join 50,000+ learners.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PopularPlansSection />
        <CategoriesSection />
        <WhyChooseSection />
        <StatisticsSection />
        <TestimonialsSection />
        <FAQSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
