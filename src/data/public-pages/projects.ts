import {
  BadgeCheck,
  ChartColumn,
  CreditCard,
  FileArchive,
  FileText,
  Handshake,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";

import { ROUTES } from "@/models/routePath";

export const projectExamples = [
  {
    title: "Customer Support Chatbot",
    description: "A chatbot that answers FAQs and hands off complex issues to staff.",
    category: "Chatbot",
    href: ROUTES.CLIENTS_PUBLIC_PAGE,
    action: "Start Similar",
    icon: MessageSquare,
  },
  {
    title: "Document OCR Workflow",
    description: "Extract structured data from invoices, forms, and uploaded documents.",
    category: "OCR",
    href: ROUTES.CLIENTS_PUBLIC_PAGE,
    action: "Plan Project",
    icon: FileText,
  },
  {
    title: "Sales Forecasting Model",
    description: "Use historical sales data to predict demand and support planning.",
    category: "Analytics",
    href: ROUTES.CLIENTS_PUBLIC_PAGE,
    action: "See Workflow",
    icon: ChartColumn,
  },
];

export const projectWorkflowSteps = [
  {
    title: "Post project requirements",
    description:
      "Clients describe the goal, budget, timeline, required skills, and expected result so experts understand the work clearly.",
    icon: FileText,
  },
  {
    title: "Invite or receive experts",
    description:
      "Clients can invite suitable experts, while experts can review projects and send proposals that match their AI skills.",
    icon: UserPlus,
  },
  {
    title: "Compare proposals",
    description:
      "Review each proposal by scope, price, timeline, and expert profile before choosing who to work with.",
    icon: BadgeCheck,
  },
  {
    title: "Work and chat in one place",
    description:
      "After matching, both sides can discuss details, keep project context, and follow progress without losing information.",
    icon: MessageSquare,
  },
  {
    title: "Pay with clearer milestones",
    description:
      "The project flow supports payment tracking so clients and experts know what has been paid and what is still pending.",
    icon: CreditCard,
  },
  {
    title: "Deliver files and source code",
    description:
      "Final documents, source files, and handoff notes can be organized around the project after the work is completed.",
    icon: FileArchive,
  },
];

export const projectTrustPoints = [
  {
    title: "Clear scope before work starts",
    description:
      "Project posts make expectations visible early, which helps reduce misunderstanding between clients and experts.",
    icon: ShieldCheck,
  },
  {
    title: "Fair matching for both sides",
    description:
      "Clients can choose experts based on proposals, while experts can decide which projects fit their skills and time.",
    icon: Handshake,
  },
  {
    title: "Built for AI service delivery",
    description:
      "The flow connects AI services, project posts, chat, files, and payment so the platform feels consistent.",
    icon: Sparkles,
  },
];
