import { ChartColumn, FileText, MessageSquare } from "lucide-react";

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
