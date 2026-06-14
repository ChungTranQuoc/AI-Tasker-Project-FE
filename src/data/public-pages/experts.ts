import { BadgeCheck, Bot, Briefcase, ChartColumn, Sparkles, Workflow } from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const expertCategories = [
  {
    title: "AI Automation Expert",
    description: "Build workflow systems and internal tools.",
    href: ROUTES.PROJECTS_PAGE,
    action: "View Projects",
    icon: Workflow,
  },
  {
    title: "Chatbot Developer",
    description: "Create assistants for support and operations.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Explore Services",
    icon: Bot,
  },
  {
    title: "Data AI Specialist",
    description: "Design analytics and prediction workflows.",
    href: ROUTES.PROJECTS_PAGE,
    action: "See Examples",
    icon: ChartColumn,
  },
];

export const expertFeatures = [
  {
    title: "Show skills",
    description: "Present your AI tools, experience, and portfolio.",
    href: ROUTES.ABOUT_PAGE,
    action: "Learn More",
    icon: BadgeCheck,
  },
  {
    title: "Find work",
    description: "Receive project invitations and proposal opportunities.",
    href: ROUTES.PROJECTS_PAGE,
    action: "View Projects",
    icon: Briefcase,
  },
  {
    title: "Create services",
    description: "Package your AI skills into clear offers.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Explore Services",
    icon: Sparkles,
  },
];

export const expertSteps = [
  { title: "Create profile", description: "Add skills, experience, bio, and portfolio." },
  { title: "Offer services", description: "Describe what AI solutions you can deliver." },
  { title: "Work with clients", description: "Manage projects, milestones, and earnings." },
];
