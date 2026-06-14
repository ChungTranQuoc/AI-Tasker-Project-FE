import {
  Bot,
  ChartColumn,
  FileSearch,
  MessageSquareText,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const marketplaceServices = [
  {
    title: "AI Chatbot Setup",
    description: "Customer support chatbot for websites and internal tools.",
    tags: ["Chatbot", "Support"],
    href: ROUTES.PROJECTS_PAGE,
    action: "View Example",
    icon: Bot,
  },
  {
    title: "Sales Assistant Bot",
    description: "Lead qualification assistant that answers questions and books meetings.",
    tags: ["Chatbot", "Sales"],
    href: ROUTES.PROJECTS_PAGE,
    action: "See Chatbot",
    icon: MessageSquareText,
  },
  {
    title: "Workflow Automation",
    description: "Automate repetitive tasks with AI-assisted workflows.",
    tags: ["Automation", "Operations"],
    href: ROUTES.PROJECTS_PAGE,
    action: "Explore Automation",
    icon: Workflow,
  },
  {
    title: "Document Processing Flow",
    description: "Extract, classify, and route documents with AI-powered automation.",
    tags: ["Automation", "Documents"],
    href: ROUTES.PROJECTS_PAGE,
    action: "View Workflow",
    icon: FileSearch,
  },
  {
    title: "Data Analysis Model",
    description: "Turn business data into reports, predictions, and insights.",
    tags: ["Analytics", "Prediction"],
    href: ROUTES.PROJECTS_PAGE,
    action: "See Details",
    icon: ChartColumn,
  },
  {
    title: "Customer Insight Dashboard",
    description: "Use AI summaries and charts to understand user behavior faster.",
    tags: ["Analytics", "Dashboard"],
    href: ROUTES.PROJECTS_PAGE,
    action: "View Analytics",
    icon: ChartColumn,
  },
];

export const marketplaceFeatures = [
  {
    title: "Verified ideas",
    description: "Start from clear AI service categories.",
    href: ROUTES.ABOUT_PAGE,
    action: "Learn More",
    icon: ShieldCheck,
  },
  {
    title: "Faster planning",
    description: "Understand scope before talking to experts.",
    href: ROUTES.CLIENTS_PUBLIC_PAGE,
    action: "For Clients",
    icon: Zap,
  },
  {
    title: "AI focused",
    description: "Everything is built around AI project work.",
    href: ROUTES.EXPERTS_PUBLIC_PAGE,
    action: "For Experts",
    icon: Bot,
  },
];
