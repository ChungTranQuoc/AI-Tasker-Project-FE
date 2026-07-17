import {
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  ChartColumn,
  FileSearch,
  FileText,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { ROUTES } from "@/models/routePath";

export type LandingLink = {
  label: string;
  href: string;
  icon?: LucideIcon;
};

export type LandingStat = {
  value: string;
  label: string;
};

export const publicCategoryLinks: LandingLink[] = [
  { label: "AI Chatbot", href: ROUTES.MARKETPLACE_PAGE, icon: Bot },
  { label: "Automation", href: ROUTES.MARKETPLACE_PAGE, icon: Workflow },
  { label: "Data Insight", href: ROUTES.PROJECTS_PAGE, icon: ChartColumn },
  { label: "Prompt System", href: ROUTES.EXPERTS_PUBLIC_PAGE, icon: Sparkles },
  { label: "OCR Workflow", href: ROUTES.PROJECTS_PAGE, icon: FileSearch },
  { label: "AI Consulting", href: ROUTES.CLIENTS_PUBLIC_PAGE, icon: BriefcaseBusiness },
];

export const homePopularTasks: LandingLink[] = [
  { label: "Customer chatbot", href: ROUTES.MARKETPLACE_PAGE },
  { label: "Invoice OCR", href: ROUTES.PROJECTS_PAGE },
  { label: "Sales forecast", href: ROUTES.PROJECTS_PAGE },
  { label: "Workflow bot", href: ROUTES.MARKETPLACE_PAGE },
  { label: "Data dashboard", href: ROUTES.MARKETPLACE_PAGE },
];

export const homeStats: LandingStat[] = [
  { value: "3+", label: "Expert proposals" },
  { value: "24h", label: "First response target" },
  { value: "Escrow", label: "Milestone protection" },
];

export const proofStats: LandingStat[] = [
  { value: "2 roles", label: "Client and expert flows" },
  { value: "6 pages", label: "Public discovery routes" },
  { value: "1 place", label: "Briefs, chat, files, payment" },
];

export const homeSteps = [
  {
    title: "Describe the AI result",
    description:
      "Turn a rough idea into a clear brief with scope, budget, timeline, and expected output.",
    icon: FileText,
    meta: "Brief",
  },
  {
    title: "Compare expert plans",
    description:
      "Review proposal quality, skills, delivery approach, and price before choosing a builder.",
    icon: BadgeCheck,
    meta: "Match",
  },
  {
    title: "Deliver with milestones",
    description:
      "Keep work, messages, payments, invoices, and final files organized around the project.",
    icon: ShieldCheck,
    meta: "Build",
  },
];

export const oldWayItems = [
  "Post a vague job and wait for messages",
  "Pick mostly from pitch text and profile claims",
  "Lose context across chat, files, and payment",
  "Handle revisions without a clear milestone view",
];

export const newWayItems = [
  "Start from an AI-ready brief and category",
  "Compare experts by scope, price, and plan",
  "Use project workspace, escrow, invoices, and files",
  "Track delivery steps from proposal to handoff",
];

export const trustHighlights = [
  {
    title: "Proof before progress",
    description:
      "Clients can compare clear plans before committing to a project workflow.",
    icon: Search,
  },
  {
    title: "Payment confidence",
    description:
      "Escrow and invoice surfaces make payment status easier to understand.",
    icon: ShieldCheck,
  },
  {
    title: "AI-specialized delivery",
    description:
      "The platform is shaped around AI services, not generic freelancing.",
    icon: Zap,
  },
  {
    title: "Conversation stays useful",
    description:
      "Project chat and deliverables keep context close to the work being built.",
    icon: MessageSquareText,
  },
];

export const testimonials = [
  {
    quote:
      "I could explain the automation problem, compare proposals, and keep the whole handoff in one place.",
    name: "Mina Tran",
    role: "Operations Lead",
    task: "Workflow automation",
  },
  {
    quote:
      "The project flow made it easier to show scope, milestones, and what the client would receive.",
    name: "Duy Nguyen",
    role: "AI Automation Expert",
    task: "Expert delivery",
  },
  {
    quote:
      "The marketplace feels focused. It is easier to find AI work than on a general freelance board.",
    name: "Sarah Le",
    role: "Startup Founder",
    task: "AI chatbot",
  },
];

export const publicFaqs = [
  {
    question: "Is this the same as a normal freelance marketplace?",
    answer:
      "No. AITasker is designed around AI services, clear project briefs, expert proposals, milestones, invoices, and delivery files.",
  },
  {
    question: "Can clients browse ideas before posting?",
    answer:
      "Yes. The marketplace and project pages help clients understand common AI use cases before they create a request.",
  },
  {
    question: "Can experts offer packaged AI services?",
    answer:
      "Yes. Experts can build a profile, list AI services, receive invitations, and manage project work from the dashboard.",
  },
];

