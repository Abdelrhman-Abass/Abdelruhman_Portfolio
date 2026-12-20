import thumbnail from "@/public/thumbnail.jpg";
import login from "@/public/login.png";
import artMarket from "@/public/artMarket.png";
import Realtor from "@/public/Realtor.png";
import illustration from "@/public/illustration.png";
import logo from "@/public/logo.png";
import rashed from "@/public/rashed.png";
import legend from "@/public/legend.png";
import property from "@/public/white-logo.webp";

export * from "@/content/site";
export * from "@/content/experience";
export * from "@/content/skills";

export const projectsData = [
  {
    title: "IT Legend Platform",
    description:
      "Course and e-commerce web platform with performance optimizations improving SEO and speed by 95%.",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Shadcn UI",
      "React Query",
      "Docker",
    ],
    imageUrl: legend,
    imageAlt:
      "IT Legend platform interface with course and e-commerce sections",
    href: "https://itlegend.net/",
  },
  {
    title: "Property Search Optimization",
    description:
      "Optimized a legacy real estate platform to achieve 95%+ Lighthouse scores and 100% accessibility using SSR and code cleanup.",
    tags: ["Next.js", "TypeScript", "Tailwind", "React Query", "Docker"],
    imageUrl: property,
    imageAlt:
      "Property search platform interface showing real-estate listings",
    href: "https://property-search.com/",
  },
  {
    title: "Rashed – AI Fake News Detection",
    description:
      "AI-powered fake news detection web app integrating Hugging Face NLP models and real-time dashboards. Awarded A+ for innovation and UX.",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Express",
      "Python",
      "BERT",
    ],
    imageUrl: rashed,
    imageAlt:
      "Rashed fake-news detector dashboard with an article input and a credibility result",
    href: "https://github.com/Abdelrhman-Abass/Rashed-GradALL",
  },
  {
    title: "Borcella – E-Commerce Platform",
    description:
      "Full e-commerce system with customer and admin panels, secure payments, and responsive design.",
    tags: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Tailwind",
      "Shadcn UI",
      "Stripe",
    ],
    imageUrl: logo,
    imageAlt: "Borcella storefront with product grid and shopping cart",
    href: "https://github.com/Abdelrhman-Abass/Borcella_Store",
  },
  {
    title: "ArtMarket",
    description:
      "Full-stack artwork marketplace built during DEPI internship, integrating payments and admin control.",
    tags: ["React", "Express.js", "PostgreSQL", "Tailwind", "Stripe"],
    imageUrl: artMarket,
    imageAlt: "ArtMarket gallery page with artwork listings and a checkout flow",
    href: "https://github.com/Abdelrhman-Abass/ArtMarket",
  },
  {
    title: "Digital Hippo",
    description:
      "Modern e-commerce app with CMS, CRUD operations, authentication, and payment system.",
    tags: ["Next.js", "TypeScript", "MongoDB", "Payload CMS", "Stripe"],
    imageUrl: thumbnail,
    imageAlt: "Digital Hippo storefront homepage with featured products",
    href: "https://github.com/Abdelrhman-Abass/digital-hippo",
  },
  {
    title: "Instagram Clone",
    description:
      "Social media platform for creating and browsing posts with authentication and optimized data fetching.",
    tags: [
      "React",
      "TypeScript",
      "React Query",
      "Appwrite",
      "Tailwind",
      "Shadcn UI",
    ],
    imageUrl: login,
    imageAlt: "Instagram clone feed and login screen in a dark interface",
    href: "https://github.com/Abdelrhman-Abass/instagram",
  },
  {
    title: "Realtor",
    description:
      "Real estate app for property management with CRUD operations, authentication, and responsive UI.",
    tags: ["React", "Firebase", "SQL", "Tailwind"],
    imageUrl: Realtor,
    imageAlt: "Realtor app property listing with filters and map preview",
    href: "https://github.com/Abdelrhman-Abass/Relator-V2",
  },
  {
    title: "JobBoard",
    description:
      "Responsive job platform with authentication, job creation, and Django REST integration.",
    tags: ["Python", "Django", "JavaScript", "Sass"],
    imageUrl: illustration,
    imageAlt: "Job board interface with a list of open roles and a search bar",
    href: "https://github.com/Abdelrhman-Abass/job-board-django",
  },
] as const;
