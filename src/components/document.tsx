import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  copy,
  paths,
  profile,
  resumePaths,
  type Locale,
} from "@/content/portfolio";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@/app/palettes.css";
import "@/app/globals.css";

const metadataBase = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
);

export function pageMetadata(locale: Locale, resume = false): Metadata {
  const languagePaths = resume ? resumePaths : paths;
  const path = languagePaths[locale];
  const title = resume
    ? `${copy[locale].resume} | ${profile.name}`
    : `${profile.name} — ${profile.title}`;

  return {
    metadataBase,
    title,
    description: copy[locale].description,
    icons: { icon: "/assets/pm.png" },
    alternates: {
      canonical: path,
      languages: {
        "pt-BR": languagePaths.pt,
        en: languagePaths.en,
        "x-default": languagePaths.pt,
      },
    },
    openGraph: {
      title,
      description: copy[locale].description,
      url: path,
      siteName: profile.name,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: locale === "pt" ? "en_US" : "pt_BR",
      type: "website",
      images: [
        {
          url: "/assets/social-cover.jpg",
          width: 1200,
          height: 630,
          alt: profile.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: copy[locale].description,
      images: ["/assets/social-cover.jpg"],
    },
  };
}

export function Document({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={copy[locale].htmlLang}>
      <body>{children}</body>
    </html>
  );
}
