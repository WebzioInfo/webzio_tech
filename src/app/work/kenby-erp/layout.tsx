import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kenby Operations System Case Study | Ernad Beverages",
  description:
    "How Webzio Technology built a live bottling operations, warehouse inventory, and daily dispatch ERP system for Ernad Beverages, achieving 99.9% order dispatch accuracy.",
  alternates: {
    canonical: "/work/kenby-erp",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://www.webziotech.in/work/kenby-erp",
    siteName: "Webzio Technology",
    title: "Kenby Operations System Case Study | Ernad Beverages | Webzio Technology",
    description:
      "Integrated bottling operations and inventory platform connecting factory floors, warehouse stock, and delivery teams in real time.",
    images: [
      {
        url: "/kenby-erp.png",
        width: 1200,
        height: 630,
        alt: "Kenby ERP Interface Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kenby Operations System Case Study | Webzio Technology",
    description: "Beverage manufacturing and inventory ERP engineered by Webzio Technology.",
    images: ["/kenby-erp.png"],
  },
};

const kenbyJsonLd = {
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
          name: "Kenby Operations System",
          item: "https://www.webziotech.in/work/kenby-erp",
        },
      ],
    },
    {
      "@type": "CreativeWork",
      "@id": "https://www.webziotech.in/work/kenby-erp/#case-study",
      name: "Kenby Operations System Case Study",
      headline: "Business Operations & Inventory ERP for Ernad Beverages",
      creator: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
      about: {
        "@type": "Thing",
        name: "Beverage Manufacturing ERP & Inventory Telemetry",
      },
      description:
        "An integrated business platform that brings bottling tracking, warehouse stock, and daily dispatch into one place, replacing manual spreadsheets.",
    },
  ],
};

export default function KenbyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(kenbyJsonLd) }}
      />
      {children}
    </>
  );
}
