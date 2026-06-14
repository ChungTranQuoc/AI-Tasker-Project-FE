import { ChartColumn, Cog, MessageSquare } from "lucide-react";

import type { PublicPageData } from "./types";

export const marketplacePage: PublicPageData = {
  hero: {
    eyebrow: "The Intelligent Exchange",
    title: "Discover Professional AI Services For Your Business",
    description:
      "Connect with AI specialists and discover ready-made solutions that help teams automate operations with architectural precision.",
  },
  sidebar: [
    { title: "Trending Categories", items: ["Generative AI Content", "Custom LLM Training", "AI Video Synthesis", "Predictive Analytics"] },
    { title: "New Services", items: ["Whisper integration", "Churn prediction model", "Support automation"] },
    { title: "Marketplace Updates", items: ["Verification standards improved", "Expert profiles show delivery history", "Escrow security guidance updated"], dark: true },
  ],
  article: {
    title: "Explore The Largest AI Service Marketplace",
    image: "https://i.pinimg.com/736x/f8/82/bd/f882bd2d5ead41a09966ad81c292f1e5.jpg",
    imageLabel: "Marketplace Intelligence",
    imageTitle: "AI services organized for real business workflows",
    paragraphs: [
      "The AITasker Marketplace is designed to bridge business needs with practical artificial intelligence solutions. Teams can explore service directions, understand expert capabilities, and prepare clearer project requirements before execution.",
      "The ecosystem is categorized into architectural layers: foundational data processing, advanced generative deployments, workflow automation, and expert-led AI implementation. This helps businesses choose solutions that fit existing operations instead of starting from a blank page.",
      "Security and clarity remain central to the marketplace model. Project expectations, deliverables, and payment protection can be described before work begins, helping both clients and experts collaborate with more confidence.",
    ],
  },
  features: {
    title: "Featured Solutions",
    description: "Ready-to-understand AI service directions for modern teams.",
    cards: [
      { title: "AI Chatbot Solutions", description: "Custom-trained conversational agents for customer support, lead qualification, and internal knowledge access.", icon: MessageSquare, details: ["Support automation", "FAQ assistant"] },
      { title: "Workflow Automation", description: "End-to-end pipeline automation connecting tools, documents, and team workflows.", icon: Cog, details: ["Task routing", "Process optimization"], featured: true },
      { title: "Machine Learning Services", description: "Predictive analytics, recommendation models, computer vision, and data science support.", icon: ChartColumn, details: ["Prediction", "Analytics"] },
    ],
  },
};


