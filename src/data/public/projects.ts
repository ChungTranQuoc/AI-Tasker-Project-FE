import { Archive, ClipboardList, Code2, MessageSquare, ShieldCheck, Wallet } from "lucide-react";

import type { PublicPageData } from "./types";

export const projectsPage: PublicPageData = {
  hero: {
    eyebrow: "Advanced Workflow Management",
    title: "Manage AI Projects From Start To Finish",
    description:
      "Streamline AI development with project tracking, escrow payments, and collaborative tools designed for technical delivery.",
  },
  sidebar: [
    { title: "Project Status", items: ["Active: Technical briefing", "Pending: Model architecture design", "Pending: Training and validation"] },
    { title: "Project Tools", items: ["Code snippets", "Dataset files", "Review notes", "Security checkpoints"], dark: true },
    { title: "Project Guides", items: ["How to hire AI architects", "Escrow protection guide"] },
  ],
  article: {
    title: "Structured Project Workflow For AI Collaboration",
    image: "https://i.pinimg.com/1200x/0d/99/6b/0d996b7f7fe018e81813ba819f8390e7.jpg",
    imageLabel: "Project Workflow",
    imageTitle: "Milestones, reviews, collaboration, and release",
    paragraphs: [
      "AI projects need more than code. They need a transparent workflow that protects client requirements, expert delivery effort, and approval checkpoints.",
      "AITasker can organize work into technical scoping, secure funding, collaborative development, and milestone release. Each stage helps teams stay aligned before the final result is approved.",
    ],
    callouts: [
      { title: "Technical Scoping", description: "Define parameters, datasets, benchmarks, and technical expectations.", icon: ClipboardList },
      { title: "Secure Funding", description: "Funds can be connected to milestone approval and delivery standards.", icon: ShieldCheck },
      { title: "Collaborative Dev", description: "Share project materials and review outputs in one structured workspace.", icon: Code2 },
      { title: "Milestone Release", description: "Approved milestones can trigger the next project phase or payment step.", icon: Wallet },
    ],
  },
  features: {
    title: "Integrated Platform Features",
    description: "Every tool needed to build and scale AI project work.",
    cards: [
      { title: "Workplace Collaboration", description: "Communication, file sharing, and project notes in a secure environment.", icon: MessageSquare },
      { title: "Deliverable Management", description: "Track model outputs, dataset versions, documentation, and review history.", icon: Archive, featured: true },
      { title: "Escrow Release Process", description: "Support multi-phase payments and trust through milestone completion.", icon: ShieldCheck },
    ],
  },
};

