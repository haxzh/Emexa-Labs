import {
  Bot,
  Code2,
  MessageCircle,
  MessageSquareText,
  Search,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  icon: LucideIcon;
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services: Service[] = [
  {
    id: "website-development",
    title: "Website Development",
    summary: "Responsive websites shaped around how your business works.",
    detail:
      "Plan and build a clear digital presence, from the first page structure to a responsive launch.",
    icon: Code2,
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    summary: "Automate repeated tasks and give teams time for focused work.",
    detail:
      "Map a workflow, identify the repetitive steps and design an automation around the way your team operates.",
    icon: Workflow,
  },
  {
    id: "ai-chatbots",
    title: "AI Chatbots",
    summary: "Helpful chat experiences for customer support and discovery.",
    detail:
      "Build a conversational experience around the information and tasks your customers need to find.",
    icon: Bot,
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp Automation",
    summary: "Support customer conversations and business workflows.",
    detail:
      "Plan WhatsApp-based communication flows for customer updates, support and routine business processes.",
    icon: MessageCircle,
  },
  {
    id: "custom-software",
    title: "Custom Software",
    summary: "Software shaped around your team’s specific requirements.",
    detail:
      "Turn a defined business need into software that fits its users, workflow and operating context.",
    icon: MessageSquareText,
  },
  {
    id: "seo-digital-growth",
    title: "SEO Services",
    summary: "Improve search visibility and help people find your digital presence.",
    detail:
      "Plan practical search, content and technical improvements that make your site easier to discover and use.",
    icon: Search,
  },
];

export const projects = [
  {
    name: "CampusSeat",
    category: "College discovery",
    description: "A college discovery and admission platform.",
  },
  {
    name: "SenseSphere AI",
    category: "AI content tools",
    description: "An AI-powered content and video automation platform.",
  },
  {
    name: "Locaa AI",
    category: "Location discovery",
    description: "An AI-powered location discovery and recommendation platform.",
  },
];
