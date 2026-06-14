import { Eye, Handshake, Rocket, ShieldCheck, Users } from "lucide-react";

import type { PublicPageData } from "./types";

export const aboutPage: PublicPageData = {
  hero: {
    eyebrow: "Our Visionary Journey",
    title: "Building The Future Of AI Collaboration",
    description:
      "AITasker is a precision-engineered ecosystem designed to bridge AI requirements with world-class technical execution.",
  },
  sidebar: [
    { title: "Platform Articles", items: ["The AI skill gap", "Decentralized compute", "Future of prompting", "Scaling knowledge"] },
    { title: "Platform Updates", items: ["V2.4 architecture rollout", "Escrow security protocols"] },
  ],
  article: {
    title: "About AITasker",
    image: "https://i.pinimg.com/736x/0e/bb/64/0ebb6477186da4a48ea616925f1573f9.jpg",
    imageLabel: "AITasker Platform",
    imageTitle: "Connecting AI talent with real project needs",
    paragraphs: [
      "In an era defined by rapid acceleration of artificial intelligence, the gap between conceptual potential and practical implementation has never been wider. Businesses need specialized talent that can translate ideas into reliable AI systems.",
      "AITasker serves as a platform where clients can discover AI experts, understand service directions, and structure project collaboration with clearer expectations.",
      "At the core, the platform values transparency, trust, and practical execution. Every milestone, deliverable, and communication point should make project work easier to understand.",
    ],
    callouts: [
      { title: "For Clients", description: "Access AI talent and service directions without the overhead of traditional hiring.", icon: Users },
      { title: "For Experts", description: "Present technical expertise and collaborate with clients that need AI delivery support.", icon: Handshake },
    ],
  },
  features: {
    title: "AITasker Foundations",
    description: "The principles that guide the public story of the platform.",
    cards: [
      { title: "Our Mission", description: "Make advanced AI talent more accessible through a structured collaboration platform.", icon: Rocket },
      { title: "Our Vision", description: "Become a trusted infrastructure layer for AI project discovery and delivery.", icon: Eye, featured: true },
      { title: "Our Values", description: "Transparency, security, technical quality, and mutual success across every project.", icon: ShieldCheck },
    ],
  },
};

