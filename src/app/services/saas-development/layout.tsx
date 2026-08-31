import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SaaS Development Services | Cloud-Native Platforms",
  description:
    "Webzio Technology builds multi-tenant SaaS platforms, automated subscription billing systems, secure cloud architectures, and scalable web apps built for rapid go-to-market.",
  alternates: {
    canonical: "/services/saas-development",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/services/saas-development",
    siteName: "Webzio Technology",
    title: "SaaS Development Services | Multi-Tenant Cloud Platforms | Webzio Technology",
    description:
      "Full-cycle SaaS development from architecture and subscription billing to automated provisioning and cloud infrastructure.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology SaaS Development Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS Development Services | Webzio Technology",
    description: "Cloud-native multi-tenant SaaS platforms and subscription software architectures.",
    images: ["/webzio-footer-logo.png"],
  },
};

const saasDevJsonLd = {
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
          name: "SaaS Development",
          item: "https://www.webziotech.in/services/saas-development",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.webziotech.in/services/saas-development/#service",
      name: "SaaS Development & Multi-Tenant Platforms",
      serviceType: "SaaS Engineering",
      description:
        "Full-cycle SaaS engineering, multi-tenant database partitioning, automated recurring billing, user permission systems, and scalable cloud deployments.",
      provider: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
    },
  ],
};

export default function SaaSDevLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(saasDevJsonLd) }}
      />
      {children}
    </>
  );
}
