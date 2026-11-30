import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Our Story & Engineering Ethos",
  description:
    "Learn about Webzio Technology, founded in Kerala, India. We are a digital product engineering studio focused on building purposeful software, high-performance web applications, and accessible digital tools for growing businesses.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/about",
    siteName: "Webzio Technology",
    title: "About Us — Our Story & Engineering Ethos | Webzio Technology",
    description:
      "Webzio Technology is a digital studio founded in Kerala, India, dedicated to building useful websites, custom software, and digital products for real businesses.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "About Webzio Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us — Our Story & Engineering Ethos | Webzio Technology",
    description:
      "Webzio Technology builds purposeful digital products, custom software, and useful web experiences.",
    images: ["/webzio-footer-logo.png"],
  },
};

const aboutJsonLd = {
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
          name: "About",
          item: "https://www.webziotech.in/about",
        },
      ],
    },
    {
      "@type": "AboutPage",
      "@id": "https://www.webziotech.in/about/#webpage",
      url: "https://www.webziotech.in/about",
      name: "About Webzio Technology",
      description: "Company background, origins in Kerala, engineering principles, and core mission of Webzio Technology.",
      publisher: {
        "@id": "https://www.webziotech.in/#organization",
      },
    },
    {
      "@type": "Person",
      "@id": "https://sanoof.webziotech.in/#person",
      name: "Mohammed Sanoof",
      jobTitle: "Entrepreneur, Founder & CEO",
      url: "https://www.webziotech.in/founder",
      image: "https://www.webziotech.in/images/founder/sanoof.jpg",
      worksFor: {
        "@id": "https://www.webziotech.in/#organization",
      },
      sameAs: [
        "https://sanoof.webziotech.in/",
        "https://www.linkedin.com/in/sanoof",
        "https://github.com/sanoof11048",
        "https://x.com/ft_Sanoof",
        "https://www.instagram.com/bysanoof/",
      ],
    },
  ],
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {children}
    </>
  );
}
