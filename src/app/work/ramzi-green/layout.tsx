import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ramzi Online Storefront Case Study | Sustainable E-Commerce",
  description:
    "How Webzio Technology built a headless e-commerce experience for Ramzi Green Living with 60ms instant page loads, dynamic catalog filters, and streamlined mobile checkout.",
  alternates: {
    canonical: "/work/ramzi-green",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://www.webziotech.in/work/ramzi-green",
    siteName: "Webzio Technology",
    title: "Ramzi Online Storefront Case Study | Webzio Technology",
    description:
      "Modern e-commerce platform engineered with instant product discovery, visual catalogs, and high-conversion mobile checkout.",
    images: [
      {
        url: "/ramzi-store.png",
        width: 1200,
        height: 630,
        alt: "Ramzi Online Storefront Interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramzi Online Storefront Case Study | Webzio Technology",
    description: "High-speed sustainable e-commerce storefront engineered by Webzio Technology.",
    images: ["/ramzi-store.png"],
  },
};

const ramziJsonLd = {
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
          name: "Ramzi Online Storefront",
          item: "https://www.webziotech.in/work/ramzi-green",
        },
      ],
    },
    {
      "@type": "CreativeWork",
      "@id": "https://www.webziotech.in/work/ramzi-green/#case-study",
      name: "Ramzi Online Storefront Case Study",
      headline: "Modern E-Commerce Experience for Ramzi Green Living",
      creator: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
      description:
        "A high-speed e-commerce platform designed with instant product filtering, immersive visuals, and a frictionless checkout flow.",
    },
  ],
};

export default function RamziLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ramziJsonLd) }}
      />
      {children}
    </>
  );
}
