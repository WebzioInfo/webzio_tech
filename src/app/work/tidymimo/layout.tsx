import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tidymimo B2B Wholesale Portal Case Study | Procurement Platform",
  description:
    "How Webzio Technology built a high-volume B2B wholesale ordering and dispatch portal for Tidymimo Hygiene Co., powering over 12 million units dispatched with zero order friction.",
  alternates: {
    canonical: "/work/tidymimo",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://www.webziotech.in/work/tidymimo",
    siteName: "Webzio Technology",
    title: "Tidymimo B2B Wholesale Portal Case Study | Webzio Technology",
    description:
      "B2B wholesale procurement and distributor dispatch portal managing multi-tier customer pricing and automated warehouse logistics.",
    images: [
      {
        url: "/tidymimo-portal.png",
        width: 1200,
        height: 630,
        alt: "Tidymimo B2B Portal Interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tidymimo B2B Wholesale Portal Case Study | Webzio Technology",
    description: "B2B procurement platform powering 12M+ units dispatched engineered by Webzio Technology.",
    images: ["/tidymimo-portal.png"],
  },
};

const tidymimoJsonLd = {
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
          name: "Tidymimo B2B Portal",
          item: "https://www.webziotech.in/work/tidymimo",
        },
      ],
    },
    {
      "@type": "CreativeWork",
      "@id": "https://www.webziotech.in/work/tidymimo/#case-study",
      name: "Tidymimo B2B Wholesale Portal Case Study",
      headline: "B2B Wholesale Procurement Portal for Tidymimo Hygiene Co.",
      creator: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
      description:
        "A wholesale ordering and logistics management portal built for distributor networks with custom tier pricing and bulk dispatch tracking.",
    },
  ],
};

export default function TidymimoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tidymimoJsonLd) }}
      />
      {children}
    </>
  );
}
