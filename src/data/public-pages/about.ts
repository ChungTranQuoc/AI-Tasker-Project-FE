import { LockKeyhole, Sparkles, Target } from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const aboutValues = [
  {
    title: "Security",
    description: "Support safer workflows for project communication.",
    href: ROUTES.PRICING_PAGE,
    action: "View Pricing",
    icon: LockKeyhole,
  },
  {
    title: "Innovation",
    description: "Help teams explore practical AI use cases.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Explore Services",
    icon: Sparkles,
  },
  {
    title: "Clarity",
    description: "Make AI service expectations easier to compare.",
    href: ROUTES.PROJECTS_PAGE,
    action: "View Projects",
    icon: Target,
  },
];

export const aboutStats = [
  { value: "AI", label: "Specialized service focus" },
  { value: "2 roles", label: "Client and expert workflows" },
  { value: "1 place", label: "Briefs, chat, invoices, files" },
];
