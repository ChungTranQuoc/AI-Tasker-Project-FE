import { Bot, Briefcase, ChartColumn, FileText, MessageSquare, Workflow } from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const clientFeatures = [
  {
    title: "Clear briefs",
    description: "Describe goals, budget, timeline, and expected outcomes.",
    href: ROUTES.PROJECTS_PAGE,
    action: "See Examples",
    icon: FileText,
  },
  {
    title: "Expert proposals",
    description: "Compare plans from AI builders before choosing.",
    href: ROUTES.EXPERTS_PUBLIC_PAGE,
    action: "Browse Experts",
    icon: Briefcase,
  },
  {
    title: "Project communication",
    description: "Keep updates and milestones easier to follow.",
    href: ROUTES.ABOUT_PAGE,
    action: "Learn More",
    icon: MessageSquare,
  },
];

export const clientSteps = [
  { title: "Post a project", description: "Share the AI problem and business context." },
  { title: "Review proposals", description: "Compare expert profiles, prices, and timelines." },
  { title: "Manage delivery", description: "Track milestones until the final handoff." },
];

export const clientUseCases = [
  {
    title: "Launch a chatbot",
    description: "Create customer support or internal assistant tools.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Explore Services",
    icon: Bot,
  },
  {
    title: "Analyze business data",
    description: "Use AI to find insights and patterns faster.",
    href: ROUTES.PROJECTS_PAGE,
    action: "View Projects",
    icon: ChartColumn,
  },
  {
    title: "Automate operations",
    description: "Reduce repetitive work across your team.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "See Automation",
    icon: Workflow,
  },
];
