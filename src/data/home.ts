import {
  CheckCircle2,
  MessageSquare,
  Network,
  Shield,
} from "lucide-react"

import { ROUTES } from "@/models/routePath"

export const homeFeatures = [
  {
    title: "AI Expert Marketplace",
    description: "Access verified AI experts and top-tier talent.",
    href: ROUTES.EXPERT_PAGE,
    action: "Explore Experts",
    icon: Network,
  },
  {
    title: "Escrow Protection",
    description: "Secure payments with milestone-based escrow.",
    href: ROUTES.ABOUT_PAGE,
    action: "Learn More",
    icon: Shield,
  },
  {
    title: "Real-time Collaboration",
    description: "Chat, share files, and track progress in real time.",
    href: ROUTES.PROJECTS_PAGE,
    action: "See How It Works",
    icon: MessageSquare,
  },
  {
    title: "AI Workflow Automation",
    description: "Automate tasks and scale your AI workflows.",
    href: ROUTES.MARKETPLACE_PAGE,
    action: "Explore Automation",
    icon: CheckCircle2,
  },
]
