import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers — Join Our Engineering & Design Team",
  description:
    "Explore career opportunities at Webzio Technology. We are looking for talented full-stack engineers, UI/UX designers, and systems architects passionate about building impactful digital products.",
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/careers",
    siteName: "Webzio Technology",
    title: "Careers — Join Our Engineering & Design Team | Webzio Technology",
    description:
      "Join Webzio Technology. Build digital systems that matter with a passionate team of engineers and designers.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Careers at Webzio Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers — Join Our Engineering & Design Team | Webzio Technology",
    description:
      "Join Webzio Technology. Build digital systems that matter with a passionate team of engineers and designers.",
    images: ["/webzio-footer-logo.png"],
  },
};

const careersJsonLd = {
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
          name: "Careers",
          item: "https://www.webziotech.in/careers",
        },
      ],
    },
    {
      "@type": "WebPage",
      "@id": "https://www.webziotech.in/careers/#webpage",
      url: "https://www.webziotech.in/careers",
      name: "Careers at Webzio Technology",
      description: "Career openings and engineering roles at Webzio Technology.",
      publisher: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
    },
  ],
};

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(careersJsonLd) }}
      />
      {children}
    </>
  );
}
