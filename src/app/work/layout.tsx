import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies & Featured Projects",
  description:
    "Explore Webzio Technology's portfolio of custom software, business operations platforms, financial invoicing engines, student portals, and high-performance e-commerce applications.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/work",
    siteName: "Webzio Technology",
    title: "Case Studies & Featured Projects | Webzio Technology",
    description:
      "Explore Webzio Technology's portfolio of custom business platforms, ERP systems, financial automation engines, and online storefronts.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology Featured Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies & Featured Projects | Webzio Technology",
    description:
      "Custom business software, ERP systems, financial automation, and digital platforms engineered for real businesses.",
    images: ["/webzio-footer-logo.png"],
  },
};

const workJsonLd = {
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
      ],
    },
    {
      "@type": "CollectionPage",
      "@id": "https://www.webziotech.in/work/#collection",
      name: "Webzio Technology Case Studies & Projects",
      url: "https://www.webziotech.in/work",
      description: "Selected digital products, custom enterprise systems, and web applications engineered by Webzio Technology.",
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          {
            "@type": "CreativeWork",
            position: 1,
            name: "Kenby Operations System",
            headline: "Business Operations & Bottling Inventory ERP",
            creator: {
              "@type": "Organization",
              name: "Webzio Technology",
            },
            description: "An integrated business platform that brings bottling tracking, inventory management, and daily dispatch into one place for Ernad Beverages.",
          },
          {
            "@type": "CreativeWork",
            position: 2,
            name: "BillAura Financial Engine",
            headline: "Billing & Invoicing Automation Platform",
            creator: {
              "@type": "Organization",
              name: "Webzio Technology",
            },
            description: "A high-speed financial management platform that automates client invoicing, payment reconciliation, and monthly reporting.",
          },
          {
            "@type": "CreativeWork",
            position: 3,
            name: "Adotzee Online Admissions",
            headline: "Student Admissions & Enrollment Portal",
            creator: {
              "@type": "Organization",
              name: "Webzio Technology",
            },
            description: "An online student application portal that helps applicants discover programs, submit records, and receive instant feedback.",
          },
          {
            "@type": "CreativeWork",
            position: 4,
            name: "Ramzi Online Storefront",
            headline: "Digital Storefront & Sustainable Commerce",
            creator: {
              "@type": "Organization",
              name: "Webzio Technology",
            },
            description: "A modern online storefront crafted for sustainable lifestyle products with zero-lag product browsing and instant checkout.",
          },
          {
            "@type": "CreativeWork",
            position: 5,
            name: "Aquzio ERP",
            headline: "Packaged Drinking Water Manufacturing ERP",
            creator: {
              "@type": "Organization",
              name: "Webzio Technology",
            },
            description: "A complete business management system built for packaged drinking water manufacturers to manage operations, 20L jars, distributors, and sales.",
          },
          {
            "@type": "CreativeWork",
            position: 6,
            name: "Tidymimo B2B Portal",
            headline: "Wholesale Ordering & B2B Procurement Portal",
            creator: {
              "@type": "Organization",
              name: "Webzio Technology",
            },
            description: "A streamlined B2B ordering portal connecting commercial buyers directly with real-time warehouse stock and order tracking.",
          },
        ],
      },
    },
  ],
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }}
      />
      {children}
    </>
  );
}
