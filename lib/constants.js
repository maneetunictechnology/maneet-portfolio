export const DEVELOPER_PROFILE = {
  name: "MANEET",
  role: "Frontend Developer",
  tagline: "Frontend developer specializing in scalable React and Next.js web applications.",
  description:
    "Frontend developer dedicated to engineering accessible, performant, and refined web applications.",
  email: "mohanmanish740@gmail.com",
  github: "https://github.com/maneetunictechnology/maneet-portfolio",
  status: "Open to Frontend Engineering Roles & Strategic Collaborations",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const SKILLS_DATA = [
  {
    name: "HTML",
    category: "Markup & Structure",
    level: "Semantic & Accessible",
    description:
      "Crafting accessible, semantic page structures, SEO landmarks, and compliant modern HTML5 standards.",
    icon: "code",
    color: "#E34F26",
    highlight: "Semantic HTML5",
  },
  {
    name: "CSS",
    category: "Styling & Architecture",
    level: "Responsive & Modern",
    description:
      "Designing responsive layouts, CSS Grid, Flexbox, custom properties, animations, and fluid typography.",
    icon: "palette",
    color: "#1572B6",
    highlight: "Fluid Grid Systems",
  },
  {
    name: "JavaScript",
    category: "Core Language",
    level: "Modern ES6+",
    description:
      "Async programming, DOM manipulation, closures, event systems, and dynamic interactive client logic.",
    icon: "terminal",
    color: "#F7DF1E",
    highlight: "ES6+ Logic & Async",
  },
  {
    name: "React",
    category: "UI Architecture",
    level: "Component Systems",
    description:
      "Component hierarchy, state management, custom hooks, virtual DOM optimization, and modular UI engineering.",
    icon: "atom",
    color: "#61DAFB",
    highlight: "Hooks & Component Trees",
  },
  {
    name: "Next.js",
    category: "Frontend Framework",
    level: "App Router & SSR",
    description:
      "Server and Client components, file-system routing, image optimization, API routes, and web vitals tuning.",
    icon: "zap",
    color: "#FFFFFF",
    highlight: "App Router & Web Vitals",
  },
  {
    name: "Tailwind CSS",
    category: "Utility Design System",
    level: "Design Token Mastery",
    description:
      "Rapid responsive UI creation, custom theme tokens, dark mode design, and clean utility architectures.",
    icon: "wind",
    color: "#38BDF8",
    highlight: "Rapid Design Systems",
  },
  {
    name: "GSAP",
    category: "Motion & Animation",
    level: "Cinematic Choreography",
    description:
      "ScrollTrigger orchestration, timeline sequencing, smooth scrubbing, text reveals, and micro-interactions.",
    icon: "sparkles",
    color: "#C7FF4A",
    highlight: "ScrollTrigger Timelines",
  },
];

export const PROJECTS_DATA = [
  {
    id: "mikumantra",
    number: "01",
    title: "MIKUMANTRA",
    category: "Jewellery E-Commerce Platform",
    tagline: "Digital storefront engineered for luxury retail performance and refined presentation.",
    description:
      "Full-featured jewellery e-commerce platform structured for clear product discovery and reliable checkout workflows.",
    details:
      "Architected with Next.js App Router, Tailwind CSS, and MongoDB to deliver responsive layouts and optimized asset delivery.",
    technologies: ["Next.js", "React", "JavaScript", "Tailwind CSS", "MongoDB"],
    heroImage: "/projects/mikumantra/hero.png",
    gallery: [
      "/projects/mikumantra/product-1.jpg",
      "/projects/mikumantra/product-2.jpg",
      "/projects/mikumantra/product-3.jpg",
    ],
    github: "https://github.com/maneetunictechnology/maneet-jwell11",
    liveDemo: "https://miku-mantra.vercel.app/",
    verifiedKeyFeatures: [
      "High-resolution product showcase with interactive inspection modal",
      "Structured catalogue navigation with category-based filtering",
      "Consistent luxury design system tailored for commercial retail",
      "Server-side rendering and optimized image delivery via Next.js App Router",
    ],
  },
];

export const JOURNEY_MILESTONES = [
  {
    year: "FOUNDATIONS",
    title: "HTML5 & CSS3 Architecture",
    description:
      "Established strong proficiency in semantic HTML5, CSS Grid, Flexbox, and responsive cross-device layouts.",
    badge: "Core Standards",
    technologies: ["HTML5", "CSS3", "Responsive Design"],
  },
  {
    year: "LOGIC",
    title: "Modern JavaScript (ES6+)",
    description:
      "Built fluency in modern JavaScript (ES6+), asynchronous programming, DOM APIs, and modular client logic.",
    badge: "Language Proficiency",
    technologies: ["ES6+", "Async / Await", "DOM API"],
  },
  {
    year: "COMPONENTS",
    title: "React Ecosystem & Hooks",
    description:
      "Adopted component-driven engineering with React, custom hooks, and maintainable state workflows.",
    badge: "UI Architecture",
    technologies: ["React", "Custom Hooks", "State Management"],
  },
  {
    year: "PRODUCTION",
    title: "Next.js & Full-Stack Interfaces",
    description:
      "Implemented production applications using Next.js App Router, SSR/SSG, API routes, and MongoDB integration.",
    badge: "Full-Stack Delivery",
    technologies: ["Next.js", "App Router", "SSR", "Tailwind CSS"],
  },
  {
    year: "EXPERIENCES",
    title: "Motion & 3D Engineering",
    description:
      "Integrated purposeful motion and interactive 3D interfaces using GSAP ScrollTrigger, Lenis, and Three.js.",
    badge: "Interactive Systems",
    technologies: ["GSAP", "ScrollTrigger", "Three.js", "Lenis"],
  },
];

export * from "./skills-data";
