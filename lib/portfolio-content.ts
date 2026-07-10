export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  image: string;
  github: string;
  live: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link: string;
  file?: string;
}

export interface HeroContent {
  badge: string;
  name: string;
  title: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  stats: Array<{ label: string; value: string }>;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  description: string;
  email: string;
  buttonLabel: string;
}

export interface FooterContent {
  copyright: string;
}

export interface NavbarContent {
  brand: string;
  items: Array<{ label: string; href: string }>;
}

export interface SeoContent {
  title: string;
  description: string;
  keywords: string[];
}

export interface PortfolioContent {
  hero: HeroContent;
  about: AboutContent;
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  contact: ContactContent;
  footer: FooterContent;
  navbar: NavbarContent;
  seo: SeoContent;
  socialLinks: SocialLink[];
  profileImage: string;
  resumeFile: string;
}

export const defaultPortfolioContent: PortfolioContent = {
  hero: {
    badge: "Available for ambitious product teams",
    name: "Subash Shah",
    title: "Software Engineer",
    description:
      "I design and build high-performance digital experiences at the intersection of product strategy, modern web engineering, and AI-enabled interfaces.",
    primaryCta: "View Projects",
    secondaryCta: "Download Resume",
    stats: [
      { label: "LeetCode Problems Solved", value: "200+" },
      { label: "GitHub Repositories", value: "150+" },
      { label: "AI Projects Built", value: "2" },
    ],
  },
  about: {
    eyebrow: "About",
    title: "Crafting thoughtful digital products with a product-minded engineering approach.",
    description:
      "I’m a software engineer who cares deeply about clarity, performance, and creating experiences that feel effortless for users.",
    points: [
      "I build polished products with strong UX and resilient engineering foundations.",
      "My work blends full-stack development with AI workflows and automation.",
      "I enjoy turning ideas into reliable, testable, and beautiful user experiences.",
    ],
  },
  skills: [
    { id: "1", name: "HTML", icon: "react:FaHtml5" },
    { id: "2", name: "CSS", icon: "react:FaCss3Alt" },
    { id: "3", name: "JavaScript", icon: "react:FaJs" },
    { id: "4", name: "TypeScript", icon: "simple:SiTypescript" },
    { id: "5", name: "React", icon: "react:FaReact" },
    { id: "6", name: "Next.js", icon: "simple:SiNextdotjs" },
    { id: "7", name: "Node.js", icon: "react:FaNodeJs" },
    { id: "8", name: "Express", icon: "simple:SiExpress" },
    { id: "9", name: "MongoDB", icon: "simple:SiMongodb" },
    { id: "10", name: "Docker", icon: "react:FaDocker" },
    { id: "11", name: "Git", icon: "react:FaGitAlt" },
    { id: "12", name: "GitHub", icon: "react:FaGithub" },
    { id: "13", name: "REST APIs", icon: "lucide:Workflow" },
    { id: "14", name: "Generative AI", icon: "lucide:BrainCircuit" },
  ],
  projects: [
    {
      id: "1",
      title: "Sage AI Workspace",
      description: "An AI-native collaboration hub for developers to prototype, review, and ship ideas faster.",
      stack: ["Next.js", "TypeScript", "OpenAI", "Tailwind"],
      image: "/project-1.svg",
      github: "https://github.com",
      live: "https://example.com",
    },
    {
      id: "2",
      title: "Pulse Analytics",
      description: "A polished analytics dashboard with immersive visuals and insight-rich user flows.",
      stack: ["React", "Node.js", "MongoDB", "Framer Motion"],
      image: "/project-2.svg",
      github: "https://github.com",
      live: "https://example.com",
    },
    {
      id: "3",
      title: "Orbit Commerce",
      description: "A premium e-commerce experience with storytelling, personalization, and optimized UX.",
      stack: ["Next.js", "Express", "Docker", "Stripe"],
      image: "/project-3.svg",
      github: "https://github.com",
      live: "https://example.com",
    },
  ],
  certifications: [
    {
      id: "1",
      name: "Full Stack Web Development",
      issuer: "Tech Academy",
      date: "March 2025",
      link: "#",
    },
    {
      id: "2",
      name: "MERN Stack Development",
      issuer: "CodeCraft Institute",
      date: "July 2024",
      link: "#",
    },
    {
      id: "3",
      name: "Docker Essentials",
      issuer: "Cloud Skills Lab",
      date: "November 2024",
      link: "#",
    },
    {
      id: "4",
      name: "Generative AI Fundamentals",
      issuer: "AI Learning Hub",
      date: "January 2025",
      link: "#",
    },
  ],
  contact: {
    eyebrow: "Contact",
    title: "Let’s build something ambitious together.",
    description:
      "If you want a refined product experience, a smart AI-powered interface, or a high-quality frontend implementation, I’d love to connect.",
    email: "suwashshah5@gmail.com",
    buttonLabel: "Reach Out",
  },
  footer: {
    copyright: "© 2026 Subash Shah. Crafted with care and a little bit of AI magic.",
  },
  navbar: {
    brand: "Subash Shah",
    items: [
      { label: "About", href: "#about" },
      { label: "Skills", href: "#skills" },
      { label: "Certifications", href: "#certifications" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  },
  seo: {
    title: "Subash Shah | Developer Portfolio",
    description: "Premium AI-inspired developer portfolio built with Next.js, Tailwind CSS, and Framer Motion.",
    keywords: ["developer", "portfolio", "nextjs", "ai"],
  },
  socialLinks: [
    { id: "1", label: "GitHub", url: "https://github.com/SubashShah05" },
    { id: "2", label: "LinkedIn", url: "https://www.linkedin.com/in/subash-shah-dev/" },
    { id: "3", label: "Email", url: "mailto:suwashshah5@gmail.com" },
  ],
  profileImage: "/profile.svg",
  resumeFile: "/resume.txt",
};

export function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}
