import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ERP Solutions & Operations Software Development",
  description:
    "Webzio Technology builds custom ERP systems, inventory management platforms, manufacturing tracking, distributor ledgers, and unified business operations software.",
  alternates: {
    canonical: "/services/erp-solutions",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/services/erp-solutions",
    siteName: "Webzio Technology",
    title: "ERP Solutions & Operations Software | Webzio Technology",
    description:
      "Digitize manufacturing, inventory, sales, distributor ledgers, and financial reconciliation with custom ERP platforms built by Webzio Technology.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology ERP Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ERP Solutions & Operations Software | Webzio Technology",
    description: "Custom ERP systems, real-time inventory tracking, and unified business operations software.",
    images: ["/webzio-footer-logo.png"],
  },
};

const erpJsonLd = {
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
          name: "Services",
          item: "https://www.webziotech.in/services",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "ERP Solutions",
          item: "https://www.webziotech.in/services/erp-solutions",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.webziotech.in/services/erp-solutions/#service",
      name: "Custom ERP Systems & Operations Software",
      serviceType: "Enterprise Resource Planning",
      description:
        "Custom ERP platforms unifying shop-floor manufacturing, real-time stock management, distributor allocation, sales billing, and business reporting.",
      provider: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
    },
  ],
};

export default function ERPLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(erpJsonLd) }}
      />
      {children}
    </>
  );
}
