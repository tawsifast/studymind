import type {
  NavLink,
  StudyPlanCard,
  CategoryItem,
  Feature,
  Statistic,
  Testimonial,
  FAQItem,
  FooterLinkGroup,
  HeroStat,
} from "@/types/home.types";

// ─── Navbar ────────────────────────────────────────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Study Plans", href: "#plans" },
  { label: "Categories", href: "#categories" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "#blog" },
];

// ─── Hero ──────────────────────────────────────────────────────────────────────
export const HERO_STATS: HeroStat[] = [
  { value: "50K+", label: "Active Learners" },
  { value: "2,400+", label: "Study Plans" },
  { value: "98%", label: "Satisfaction Rate" },
];

// ─── Popular Study Plans ───────────────────────────────────────────────────────
export const POPULAR_PLANS: StudyPlanCard[] = [
  {
    id: "1",
    title: "IELTS Academic Complete Preparation",
    category: "Language",
    duration: "90 days",
    topics: 48,
    difficulty: "Intermediate",
    rating: 4.9,
    students: 12400,
    emoji: "📝",
    badge: "Trending",
  },
  {
    id: "2",
    title: "Data Structures & Algorithms Mastery",
    category: "Computer Science",
    duration: "60 days",
    topics: 36,
    difficulty: "Advanced",
    rating: 4.8,
    students: 9800,
    emoji: "⚙️",
    badge: "Popular",
  },
  {
    id: "3",
    title: "Full-Stack Web Development Bootcamp",
    category: "Programming",
    duration: "120 days",
    topics: 72,
    difficulty: "Beginner",
    rating: 4.7,
    students: 15200,
    emoji: "🌐",
    badge: "New",
  },
  {
    id: "4",
    title: "CFA Level 1 Financial Analysis",
    category: "Finance",
    duration: "150 days",
    topics: 96,
    difficulty: "Advanced",
    rating: 4.9,
    students: 7600,
    emoji: "📈",
  },
  {
    id: "5",
    title: "UI/UX Design Fundamentals",
    category: "Design",
    duration: "45 days",
    topics: 28,
    difficulty: "Beginner",
    rating: 4.8,
    students: 11300,
    emoji: "🎨",
    badge: "Trending",
  },
  {
    id: "6",
    title: "Machine Learning with Python",
    category: "AI & ML",
    duration: "80 days",
    topics: 52,
    difficulty: "Intermediate",
    rating: 4.7,
    students: 8900,
    emoji: "🤖",
  },
];

// ─── Categories ────────────────────────────────────────────────────────────────
export const CATEGORIES: CategoryItem[] = [
  { id: "1", name: "Computer Science", icon: "💻", count: 420, color: "from-blue-500/10 to-cyan-500/10 border-blue-500/20" },
  { id: "2", name: "Mathematics", icon: "📐", count: 315, color: "from-violet-500/10 to-purple-500/10 border-violet-500/20" },
  { id: "3", name: "Science", icon: "🔬", count: 280, color: "from-emerald-500/10 to-green-500/10 border-emerald-500/20" },
  { id: "4", name: "Language Learning", icon: "🌍", count: 390, color: "from-amber-500/10 to-orange-500/10 border-amber-500/20" },
  { id: "5", name: "Business & Finance", icon: "💼", count: 265, color: "from-rose-500/10 to-pink-500/10 border-rose-500/20" },
  { id: "6", name: "Design & Art", icon: "🎨", count: 198, color: "from-indigo-500/10 to-blue-500/10 border-indigo-500/20" },
  { id: "7", name: "History", icon: "🏛️", count: 145, color: "from-yellow-500/10 to-amber-500/10 border-yellow-500/20" },
  { id: "8", name: "AI & Machine Learning", icon: "🤖", count: 180, color: "from-cyan-500/10 to-teal-500/10 border-cyan-500/20" },
];

// ─── Features ──────────────────────────────────────────────────────────────────
export const FEATURES: Feature[] = [
  {
    id: "1",
    title: "AI-Generated Study Plans",
    description:
      "Our AI analyzes your goals, learning pace, and schedule to generate a personalized study roadmap in seconds.",
    icon: "✨",
  },
  {
    id: "2",
    title: "Spaced Repetition",
    description:
      "Scientifically proven review scheduling ensures you retain what you learn with maximum efficiency.",
    icon: "🔄",
  },
  {
    id: "3",
    title: "Progress Analytics",
    description:
      "Rich dashboards visualize your learning journey with streaks, completion rates, and confidence levels.",
    icon: "📊",
  },
  {
    id: "4",
    title: "Adaptive Difficulty",
    description:
      "The system continuously adjusts the difficulty and pacing based on your performance to keep you in the optimal learning zone.",
    icon: "🎯",
  },
  {
    id: "5",
    title: "Cross-Device Sync",
    description:
      "Seamlessly continue studying across all your devices. Your progress is always saved in real time.",
    icon: "📱",
  },
  {
    id: "6",
    title: "Expert-Curated Content",
    description:
      "Every topic is structured by domain experts and enhanced by AI for clarity, accuracy, and depth.",
    icon: "🎓",
  },
];

// ─── Statistics ────────────────────────────────────────────────────────────────
export const STATISTICS: Statistic[] = [
  {
    id: "1",
    value: "50",
    suffix: "K+",
    label: "Active Learners",
    description: "Students achieving their goals daily",
  },
  {
    id: "2",
    value: "2.4",
    suffix: "M+",
    label: "Topics Completed",
    description: "Knowledge milestones unlocked",
  },
  {
    id: "3",
    value: "98",
    suffix: "%",
    label: "Satisfaction Rate",
    description: "Of users recommend StudyMind",
  },
  {
    id: "4",
    value: "3",
    suffix: "x",
    label: "Faster Learning",
    description: "Compared to traditional methods",
  },
];

// ─── Testimonials ──────────────────────────────────────────────────────────────
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Software Engineer at Google",
    avatar: "SC",
    content:
      "StudyMind completely transformed how I prepared for my system design interviews. The AI-generated plan was so precise — I passed at my first attempt.",
    rating: 5,
    plan: "Data Structures & Algorithms",
  },
  {
    id: "2",
    name: "Marcus Johnson",
    role: "CFA Candidate",
    avatar: "MJ",
    content:
      "The spaced repetition feature is incredible. I retained 80% more of the CFA material compared to my previous self-study attempt. This app is a game changer.",
    rating: 5,
    plan: "CFA Level 1",
  },
  {
    id: "3",
    name: "Priya Sharma",
    role: "Language Teacher",
    avatar: "PS",
    content:
      "I scored Band 8 on IELTS on my first try, following the StudyMind plan exactly. The daily structure kept me accountable and focused.",
    rating: 5,
    plan: "IELTS Academic",
  },
  {
    id: "4",
    name: "David Kim",
    role: "Product Designer",
    avatar: "DK",
    content:
      "The progress analytics are beautifully designed and genuinely motivating. I can see exactly where I stand and what to focus on next. Highly recommended.",
    rating: 5,
    plan: "UI/UX Fundamentals",
  },
];

// ─── FAQ ───────────────────────────────────────────────────────────────────────
export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "1",
    question: "How does the AI generate my study plan?",
    answer:
      "Our AI analyzes your target goal, current knowledge level, available study time per day, and deadline. It then builds a day-by-day structured plan optimized for retention and completion, using evidence-based learning principles.",
  },
  {
    id: "2",
    question: "Can I modify my study plan after it's generated?",
    answer:
      "Absolutely. Every study plan is fully editable. You can add, remove, or reorder topics, adjust your daily time commitment, and the AI will automatically recalculate the schedule accordingly.",
  },
  {
    id: "3",
    question: "What makes spaced repetition different from regular review?",
    answer:
      "Spaced repetition schedules reviews at scientifically optimal intervals — just before you'd typically forget. This dramatically increases long-term retention while reducing total study time by up to 40%.",
  },
  {
    id: "4",
    question: "Is StudyMind suitable for professional certifications?",
    answer:
      "Yes! StudyMind has expert-curated templates for IELTS, TOEFL, CFA, AWS, Google Cloud, PMP, and dozens of other major certifications. You can also create a fully custom plan from scratch.",
  },
  {
    id: "5",
    question: "How do I get started?",
    answer:
      "Sign up for a free account, tell the AI what you want to study and by when, and your personalized plan will be ready in under 30 seconds. No credit card required to start.",
  },
  {
    id: "6",
    question: "Is my data private and secure?",
    answer:
      "Your data is encrypted at rest and in transit. We never sell your personal information. You can export or delete your account data at any time from your profile settings.",
  },
];

// ─── Footer ────────────────────────────────────────────────────────────────────
export const FOOTER_LINKS: FooterLinkGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#" },
      { label: "Study Plans", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Changelog", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press Kit", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Contact Us", href: "#" },
      { label: "Status", href: "#" },
      { label: "Community", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
    ],
  },
];
