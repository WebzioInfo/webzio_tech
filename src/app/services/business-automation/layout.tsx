import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Business Automation & Workflow Integration Services",
  description:
    "Webzio Technology builds custom workflow automation, API integration pipelines, scheduled background sync, and automated document processing systems.",
  alternates: {
    canonical: "/services/business-automation",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/services/business-automation",
    siteName: "Webzio Technology",
    title: "Business Automation & Workflow Integrations | Webzio Technology",
    description:
      "Eliminate repetitive manual tasks with automated workflows, cross-platform API bridges, and real-time data synchronization.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology Business Automation Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Automation & Workflow Integrations | Webzio Technology",
    description: "Workflow automation, cross-software integrations, and data synchronization pipelines.",
    images: ["/webzio-footer-logo.png"],
  },
};

const automationJsonLd = {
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
          name: "Business Automation",
          item: "https://www.webziotech.in/services/business-automation",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.webziotech.in/services/business-automation/#service",
      name: "Business Automation & Workflow Integration",
      serviceType: "Workflow Automation",
      description:
        "Bespoke business automation, webhooks, API bridges, background queues, and automated document extraction pipelines.",
      provider: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
    },
  ],
};

export default function AutomationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(automationJsonLd) }}
      />
      {children}
    </>
  );
}
