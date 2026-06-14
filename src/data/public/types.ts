import type { LucideIcon } from "lucide-react";

export type HeroData = {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
};

export type InfoCardData = {
  title: string;
  description: string;
  icon: LucideIcon;
  details?: string[];
  featured?: boolean;
};

export type ListPanelData = {
  title: string;
  items: string[];
  dark?: boolean;
};

export type ArticleData = {
  title: string;
  image?: string;
  imageLabel?: string;
  imageTitle?: string;
  paragraphs: string[];
  callouts?: InfoCardData[];
};

export type FeatureSectionData = {
  title: string;
  description?: string;
  cards: InfoCardData[];
};

export type PublicPageData = {
  hero: HeroData;
  sidebar: ListPanelData[];
  article: ArticleData;
  features: FeatureSectionData;
};
