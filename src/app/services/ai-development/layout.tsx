import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Solutions & Custom AI Development",
  description:
    "Webzio Technology engineers custom AI solutions, generative AI models, Retrieval-Augmented Generation (RAG) pipelines, autonomous AI agents, and intelligent workflow automation.",
  alternates: {
    canonical: "/services/ai-development",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/services/ai-development",
    siteName: "Webzio Technology",
    title: "AI Solutions & Custom AI Development | Webzio Technology",
    description:
      "Custom AI applications, LLM integration, enterprise RAG search engines, AI agents, and intelligent automation engineered by Webzio Technology.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology AI Development Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Solutions & Custom AI Development | Webzio Technology",
    description: "Custom AI solutions, autonomous AI agents, and enterprise LLM integrations.",
    images: ["/webzio-footer-logo.png"],
  },
};

const aiDevJsonLd = {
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
          name: "AI Development",
          item: "https://www.webziotech.in/services/ai-development",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.webziotech.in/services/ai-development/#service",
      name: "AI Development & Intelligent Automation",
      serviceType: "Artificial Intelligence Development",
      description:
        "Custom AI agents, LLM integrations, document intelligence, RAG vector retrieval, and automated decision engines.",
      provider: {
        "@id": "https://www.webziotech.in/#organization",
      },
    },
  ],
};

export default function AIDevLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aiDevJsonLd) }}
      />
      {children}
    </>
  );
}
