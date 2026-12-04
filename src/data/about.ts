import {
  Box,
  CalendarDays,
  Eye,
  Handshake,
  Layers,
  PieChart,
  Rocket,
  ShieldCheck,
  Sprout,
  Target,
  UsersRound,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type AboutIconItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type AboutMetric = {
  value: string;
  label: string;
  icon: LucideIcon;
};

export type AboutStatement = {
  title: string;
  description: string;
  variant: "mission" | "vision";
  icon: LucideIcon;
};

export const aboutStoryPillars: AboutIconItem[] = [
  {
    title: "Innovation First",
    description: "We build future-ready solutions.",
    icon: Rocket,
  },
  {
    title: "Client Focused",
    description: "Your growth is our priority.",
    icon: UsersRound,
  },
  {
    title: "Results Driven",
    description: "We deliver measurable business impact.",
    icon: Layers,
  },
];

export const aboutMetrics: AboutMetric[] = [
  { value: "50+", label: "Projects Delivered", icon: Box },
  { value: "30+", label: "Happy Clients", icon: UsersRound },
  { value: "98%", label: "Client Satisfaction", icon: PieChart },
  { value: "3+", label: "Years of Experience", icon: CalendarDays },
];

export const aboutStatements: AboutStatement[] = [
  {
    title: "Our Mission",
    description:
      "To simplify business through innovative technology, automation, and high-quality digital solutions.",
    variant: "mission",
    icon: Target,
  },
  {
    title: "Our Vision",
    description:
      "To become a trusted global technology partner known for innovation, reliability, and creating real business value.",
    variant: "vision",
    icon: Eye,
  },
];

export const aboutPrinciples: AboutIconItem[] = [
  {
    title: "Innovation",
    description: "We keep exploring better and smarter solutions.",
    icon: Zap,
  },
  {
    title: "Quality",
    description: "We deliver reliable, secure and scalable products.",
    icon: ShieldCheck,
  },
  {
    title: "Transparency",
    description: "We believe in honest communication and trust.",
    icon: Handshake,
  },
  {
    title: "Growth",
    description: "We build solutions that create long-term value.",
    icon: Sprout,
  },
];
