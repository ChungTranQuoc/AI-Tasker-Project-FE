import { Building2, UserRound, Wallet } from "lucide-react";

import type { PublicPageData } from "./types";

export const pricingPage: PublicPageData = {
  hero: {
    eyebrow: "Transparent Intelligence",
    title: "Simple And Transparent Pricing",
    description:
      "Join AITasker with a clear understanding of platform roles, escrow protection, and flexible pricing paths.",
  },
  sidebar: [
    { title: "Pricing FAQs", items: ["Is there a signup fee?", "How are fees calculated?", "Do you offer refunds?"] },
    { title: "Fee Highlights", items: ["No monthly maintenance fees", "Transparent escrow protection", "Enterprise discounts can be discussed"], dark: true },
  ],
  article: {
    title: "Transparent Pricing For Clients And Experts",
    image: "https://i.pinimg.com/736x/98/f1/66/98f166071b5c45eb27f2776143f2e00d.jpg",
    imageLabel: "Pricing Overview",
    imageTitle: "Pricing can follow client, expert, or enterprise paths",
    paragraphs: [
      "Pricing for AI work should be easy to understand before a project begins. Instead of forcing one fixed public number, AITasker can explain how client needs, expert services, and enterprise requirements affect the final budget.",
      "The escrow integrity protocol helps connect payment to approved project progress. This protects clients from unclear delivery and gives experts a reliable path to receive funds after milestone approval.",
      "For organizations handling larger volumes of AI-driven projects, custom enterprise paths can include dedicated support, workflow agreements, and integration planning.",
    ],
  },
  features: {
    title: "Choose Your Path",
    description: "Pricing directions can be presented by role instead of fixed monthly packages.",
    cards: [
      { title: "Client Pricing", description: "Optimized for individuals and businesses seeking AI expertise.", icon: UserRound, details: ["Project posting", "Expert pool access", "Secure payment vault"] },
      { title: "Expert Pricing", description: "A professional standard for AI developers and consultants.", icon: Wallet, details: ["Zero startup costs", "Verified listings", "Payment transparency"], featured: true },
      { title: "Enterprise Pricing", description: "Customized infrastructure for high-volume AI operations.", icon: Building2, details: ["Volume-based discounts", "API and SSO planning", "Dedicated success support"] },
    ],
  },
};

