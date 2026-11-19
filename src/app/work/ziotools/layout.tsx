import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ZioTools Web Utilities Suite Case Study",
  description:
    "How Webzio Technology engineered ZioTools, a privacy-first browser utility suite with 97+ client-side tools, instant execution, zero tracking, and offline PWA capability.",
  alternates: {
    canonical: "/work/ziotools",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://www.webziotech.in/work/ziotools",
    siteName: "Webzio Technology",
    title: "ZioTools Web Utilities Suite Case Study | Webzio Technology",
    description:
      "Ultra-fast, 100% client-side privacy-first web utility suite featuring 97+ browser tools for developers, writers, and power users.",
    images: [
      {
        url: "/images/ziotools-preview.png",
        width: 1200,
        height: 630,
        alt: "ZioTools Web Utilities Suite Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZioTools Web Utilities Suite Case Study | Webzio Technology",
    description: "Client-side privacy-first utilities platform engineered by Webzio Technology.",
    images: ["/images/ziotools-preview.png"],
  },
};

const ziotoolsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.webziotech.in/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Work",
          item: "https://www.webziotech.in/work",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "ZioTools Web Utilities Suite",
          item: "https://www.webziotech.in/work/ziotools",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://ziotools.webziotech.in/#software",
      name: "ZioTools",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      url: "https://ziotools.webziotech.in/",
      author: {
        "@id": "https://www.webziotech.in/#organization",
      },
      description:
        "An ultra-fast, 100% client-side privacy-first web utility suite featuring 97+ browser tools for developers, students, writers, and power users.",
    },
    {
      "@type": "CreativeWork",
      "@id": "https://www.webziotech.in/work/ziotools/#case-study",
      name: "ZioTools Web Utilities Suite Case Study",
      headline: "Privacy-First Client-Side Web Utilities Engineering for ZioTools",
      creator: {
        "@id": "https://www.webziotech.in/#organization",
      },
      description:
        "Case study on engineering a 97+ tool web utility platform with zero server uploads, Next.js 16, React 19, and PWA capabilities.",
    },
  ],
};

export default function ZioToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ziotoolsJsonLd) }}
      />
      {children}
    </>
  );
}
