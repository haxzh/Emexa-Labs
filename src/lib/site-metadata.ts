import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const canonical = (path: string) => siteUrl ? new URL(path, siteUrl).toString() : undefined;

export const siteMetadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Emexa Labs | Digital experiences for growing businesses",
    template: "%s | Emexa Labs",
  },
  description:
    "Emexa Labs builds websites, AI automation, chatbots, WhatsApp workflows and custom software for businesses.",
  openGraph: {
    type: "website",
    title: "Emexa Labs | Digital experiences for growing businesses",
    description:
      "Websites, AI automation and custom software shaped around business needs.",
    images: [
      {
        url: "/images/emexa-orbit.webp",
        width: 1224,
        height: 630,
        alt: "Abstract orbital artwork in plum and magenta tones",
      },
    ],
    ...(canonical("/") ? { url: canonical("/") } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Emexa Labs | Digital experiences for growing businesses",
    description:
      "Websites, AI automation and custom software shaped around business needs.",
    images: ["/images/emexa-orbit.webp"],
  },
  ...(canonical("/") ? { alternates: { canonical: canonical("/") } } : {}),
};

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const url = canonical(path);
  return {
    title,
    description,
    openGraph: {
      type: "website",
      title,
      description,
      images: ["/images/emexa-orbit.webp"],
      ...(url ? { url } : {}),
    },
    ...(url ? { alternates: { canonical: url } } : {}),
  };
}
