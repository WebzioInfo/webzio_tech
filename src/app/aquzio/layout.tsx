import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aquzio — Packaged Drinking Water Plant Management & ERP System",
  description:
    "Aquzio is a dedicated business management ERP system built for packaged drinking water plants and 20L jar bottling manufacturers to manage production, raw materials, distributor ledger, sales, quality logs, and jar recovery.",
  alternates: {
    canonical: "/aquzio",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/aquzio",
    siteName: "Webzio Technology",
    title: "Aquzio — Packaged Drinking Water Plant Management & ERP System | Webzio Technology",
    description:
      "Run your water manufacturing business with confidence. Aquzio unifies daily production, 20L jar tracking, distributor allocation, sales, and accounts into one simple app.",
    images: [
      {
        url: "/images/aquzio/aquzio_hero_plant_1786548635956.png",
        width: 1200,
        height: 630,
        alt: "Aquzio Water Manufacturing Management ERP System",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aquzio — Packaged Drinking Water Plant Management & ERP System",
    description:
      "All-in-one ERP built specifically for water bottling plants and 20L jar manufacturers.",
    images: ["/images/aquzio/aquzio_hero_plant_1786548635956.png"],
  },
};

const aquzioJsonLd = {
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
          name: "Aquzio ERP",
          item: "https://www.webziotech.in/aquzio",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://www.webziotech.in/aquzio/#software",
      name: "Aquzio ERP",
      operatingSystem: "Web Browser, iOS, Android, Cloud",
      applicationCategory: "BusinessApplication",
      description:
        "Comprehensive enterprise management system for packaged drinking water bottling plants, featuring real-time 20L jar tracking, production logging, distributor ledgers, and billing.",
      creator: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "Demo available upon request",
      },
      featureList: [
        "Shop Floor Bottling Line Production Tracking",
        "20L Reusable Jar Recovery & Deposit Ledger",
        "Raw Material & Finished Goods Inventory Management",
        "Distributor Allocation & Account Ledger",
        "GST-Ready Sales Invoicing & Daily Cash Reconciliation",
        "Water Quality Testing & TDS / pH Lab Logs",
        "Executive Evening Profit & Loss Summaries",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is Aquzio ERP?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Aquzio is a specialized business management platform engineered by Webzio Technology specifically for packaged drinking water manufacturers to manage daily plant production, raw materials, 20L jars, distributors, sales, and accounts from one unified workplace.",
          },
        },
        {
          "@type": "Question",
          name: "How does Aquzio solve 20L jar loss in water plants?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Aquzio features a signature 20L jar recovery ledger that records jar circulation through Plant → Distributor → Retail Customer → Return → Plant, pinpointing bottle balances and eliminating lost inventory leakage.",
          },
        },
        {
          "@type": "Question",
          name: "Who is Aquzio built for?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Aquzio is built for water business owners, plant managers, production teams, distributors, sales representatives, and quality assurance personnel in packaged water and mineral water manufacturing companies.",
          },
        },
      ],
    },
  ],
};

export default function AquzioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aquzioJsonLd) }}
      />
      {children}
    </>
  );
}
