import { ROUTES } from "@/models/routePath";

export const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    description: "For students and first-time users.",
    features: ["Browse pages", "View project examples", "Create account"],
    actionHref: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`,
  },
  {
    name: "Pro",
    price: "5%",
    description: "For active clients and experts.",
    features: ["Project workflow", "Expert marketplace", "Milestone support"],
    actionHref: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`,
  },
  {
    name: "Business",
    price: "Custom",
    description: "For teams managing multiple projects.",
    features: ["Team workspace", "Advanced support", "Custom workflows"],
    actionHref: `${ROUTES.AUTH_PAGE}/${ROUTES.REGISTER_PAGE}`,
  },
];

export const pricingFaqs = [
  { question: "Is pricing final?", answer: "This is placeholder content for the public pricing page." },
  { question: "Can clients register now?", answer: "Users can start from the registration flow already in the app." },
];
