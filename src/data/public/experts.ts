import { BadgeCheck, Store, Wallet } from "lucide-react";

import type { PublicPageData } from "./types";

export const expertsPage: PublicPageData = {
  hero: {
    eyebrow: "For AI Professionals",
    title: "Turn Your AI Skills Into Income",
    description:
      "Publish specialized AI services, manage projects with precision, and present your technical expertise to clients.",
  },
  sidebar: [
    { title: "Expert Resources", items: ["Optimization guide", "Pricing strategy", "Escrow documentation", "Model training API"] },
    { title: "Top Expert Fields", items: ["LLM fine-tuning", "AI agent development", "Stable diffusion", "RAG architecture", "Vision systems"] },
    { title: "Track Earnings", items: ["Real-time withdrawal status", "Revenue projections", "Wallet transparency"], dark: true },
  ],
  article: {
    title: "Grow Your AI Career With AITasker",
    image: "https://i.pinimg.com/1200x/95/70/a7/9570a740dff319b472f298de32eec435.jpg",
    imageLabel: "Expert Workspace",
    imageTitle: "Portfolio, service publishing, and project delivery",
    paragraphs: [
      "AI expertise is valuable when it can be explained, packaged, and delivered clearly. AITasker gives experts a place to present capabilities, service direction, and technical experience in a more structured way.",
      "Expert profiles can act as a professional portfolio, showing service focus, delivery standards, and project strengths. This helps clients understand what kind of AI work an expert is prepared to handle.",
      "The withdrawal process and project workflow can be connected to approved milestones, making payment expectations easier to understand for both sides.",
    ],
  },
  features: {
    title: "The Expert Workflow",
    description: "Tools designed to help experts present, manage, and deliver AI work.",
    cards: [
      { title: "Publish AI Services", description: "List specialized capabilities from GPT apps to machine learning workflows.", icon: Store, details: ["Service profile", "Technical scope"] },
      { title: "Manage Client Projects", description: "Keep communication, files, reviews, and milestones organized.", icon: BadgeCheck, details: ["Workspace", "Milestones"], featured: true },
      { title: "Receive Secure Payments", description: "Track approved work and withdrawal status through a transparent payment flow.", icon: Wallet, details: ["Wallet", "Escrow release"] },
    ],
  },
};

