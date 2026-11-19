import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SyncMie Smart NFC Platform Case Study",
  description:
    "How Webzio Technology engineered SyncMie, a contactless smart NFC business card and digital networking platform featuring an interactive 3D Live Design Studio and cloud profile management.",
  alternates: {
    canonical: "/work/syncmie",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://www.webziotech.in/work/syncmie",
    siteName: "Webzio Technology",
    title: "SyncMie Smart NFC Platform Case Study | Webzio Technology",
    description:
      "Custom NFC business cards and digital networking platform with interactive 3D studio, engineered by Webzio Technology.",
    images: [
      {
        url: "/images/syncmie-card.png",
        width: 1200,
        height: 630,
        alt: "SyncMie Smart NFC Card Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SyncMie Smart NFC Platform Case Study | Webzio Technology",
    description: "Smart NFC hardware and digital networking software engineered by Webzio Technology.",
    images: ["/images/syncmie-card.png"],
  },
};

const syncmieJsonLd = {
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
          name: "SyncMie Smart NFC Platform",
          item: "https://www.webziotech.in/work/syncmie",
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://syncmie.webziotech.in/#software",
      name: "SyncMie",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      url: "https://syncmie.webziotech.in/",
      author: {
        "@id": "https://www.webziotech.in/#organization",
      },
      description:
        "Smart NFC business cards and contactless digital networking platform featuring interactive 3D card customization, instant contact sharing, and lead capture.",
    },
    {
      "@type": "CreativeWork",
      "@id": "https://www.webziotech.in/work/syncmie/#case-study",
      name: "SyncMie Smart NFC Platform Case Study",
      headline: "Smart Hardware Integration & 3D Web Engineering for SyncMie",
      creator: {
        "@id": "https://www.webziotech.in/#organization",
      },
      description:
        "Case study on building SyncMie's real-time 3D NFC design studio, secure authentication, and profile sharing platform with NestJS, React, and Three.js.",
    },
  ],
};

export default function SyncMieLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(syncmieJsonLd) }}
      />
      {children}
    </>
  );
}
