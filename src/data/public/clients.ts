import { ClipboardList, FileCheck2, ShieldCheck } from "lucide-react";

import type { PublicPageData } from "./types";

export const clientsPage: PublicPageData = {
  hero: {
    eyebrow: "Enterprise-Grade Collaboration",
    title: "Hire AI Experts Without Risk",
    description:
      "Transform your business with AITasker. Create high-impact projects, manage expert collaboration with precision, and keep deliverables clear.",
  },
  sidebar: [
    { title: "Client Hub", items: ["Client guides", "Success stories", "Client tools"] },
    { title: "Dedicated Support", items: ["Project managers can help scope AI initiatives", "Requirements can be clarified before expert selection"], dark: true },
  ],
  article: {
    title: "A Better Way For Clients To Build AI Projects",
    image: "https://i.pinimg.com/1200x/0e/8b/5b/0e8b5b3afb8c922f34bb1230c7c99bc5.jpg",
    imageLabel: "Client Workspace",
    imageTitle: "AI project planning with clear scope and review",
    paragraphs: [
      "Navigating AI work requires more than hiring talent. It requires a structured framework for collaboration, project visibility, and delivery expectations. AITasker helps clients translate business needs into clearer expert-ready requirements.",
      "Structured hiring begins with clear objectives, milestones, and success criteria. Clients can compare proposals, review expert profiles, and understand how each candidate may approach the project before work begins.",
      "After expert selection, project work can move through a shared workspace where files, deliverables, messages, and approval checkpoints stay organized.",
    ],
    callouts: [
      { title: "Escrow Funding", description: "Project funds can be held securely and released when approved milestones are completed.", icon: ShieldCheck },
      { title: "The Workplace", description: "A unified space for communication, deliverable review, and project history.", icon: FileCheck2 },
    ],
  },
  features: {
    title: "Precision in Every Step",
    description: "A client workflow designed for reliability and clarity.",
    cards: [
      { title: "Create Job Posts", description: "Define AI objectives, technical requirements, and delivery expectations.", icon: ClipboardList, details: ["AI-assisted briefing", "Requirement structure"] },
      { title: "Review Expert Applications", description: "Access a curated view of expert capabilities, project history, and proposed approach.", icon: FileCheck2, details: ["Profile review", "Capability match"], featured: true },
      { title: "Secure Escrow Payment", description: "Understand how funding and milestone approval can reduce delivery risk.", icon: ShieldCheck, details: ["Milestone release", "Conflict support"] },
    ],
  },
};
