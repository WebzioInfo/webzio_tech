import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BillAura Financial Engine Case Study | Invoicing Automation",
  description:
    "How Webzio Technology re-architected the core billing and invoicing pipeline for BillAura Technologies, accelerating monthly financial reconciliation cycles by 300%.",
  alternates: {
    canonical: "/work/billaura",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://www.webziotech.in/work/billaura",
    siteName: "Webzio Technology",
    title: "BillAura Financial Engine Case Study | Invoicing Automation | Webzio Technology",
    description:
      "High-speed financial management platform automating client invoicing, payment reconciliation, and reporting.",
    images: [
      {
        url: "/billaura-accounting.png",
        width: 1200,
        height: 630,
        alt: "BillAura Financial Interface Showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BillAura Financial Engine Case Study | Webzio Technology",
    description: "Financial automation and billing platform engineered by Webzio Technology.",
    images: ["/billaura-accounting.png"],
  },
};

const billauraJsonLd = {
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
          name: "BillAura Financial Engine",
          item: "https://www.webziotech.in/work/billaura",
        },
      ],
    },
    {
      "@type": "CreativeWork",
      "@id": "https://www.webziotech.in/work/billaura/#case-study",
      name: "BillAura Financial Engine Case Study",
      headline: "Billing & Invoicing Automation Platform for BillAura Technologies",
      creator: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
      description:
        "High-speed financial management platform that automates client invoicing, payment reconciliation, and monthly reporting.",
    },
  ],
};

export default function BillAuraLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(billauraJsonLd) }}
      />
      {children}
    </>
  );
}
