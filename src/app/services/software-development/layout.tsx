import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Software Development Services",
  description:
    "Webzio Technology builds custom enterprise software, scalable backend systems, secure APIs, and operational workflow platforms tailored to your business architecture.",
  alternates: {
    canonical: "/services/software-development",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/services/software-development",
    siteName: "Webzio Technology",
    title: "Custom Software Development Services | Webzio Technology",
    description:
      "Enterprise-grade custom software development, API architecture, database engineering, and legacy modernization by Webzio Technology.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology Custom Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Software Development Services | Webzio Technology",
    description: "Enterprise software, custom API architectures, and resilient backend systems.",
    images: ["/webzio-footer-logo.png"],
  },
};

const softwareDevJsonLd = {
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
          name: "Custom Software Development",
          item: "https://www.webziotech.in/services/software-development",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.webziotech.in/services/software-development/#service",
      name: "Custom Software Development",
      serviceType: "Software Engineering",
      description:
        "Bespoke business platforms, high-throughput APIs, operational tools, database engineering, and legacy software modernization.",
      provider: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
    },
  ],
};

export default function SoftwareDevLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareDevJsonLd) }}
      />
      {children}
    </>
  );
}
