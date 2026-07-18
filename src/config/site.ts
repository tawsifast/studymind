export const siteConfig = {
  name: "StudyMind",
  description: "AI-Powered Study Planner for smart learning",
  url: "http://localhost:3000",
  ogImage: "http://localhost:3000/og.jpg",
  links: {
    github: "https://github.com/yourusername/studymind",
  },
} as const;

export type SiteConfig = typeof siteConfig;
