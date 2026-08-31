import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Adotzee Online Admissions Portal Case Study | Higher Education",
  description:
    "How Webzio Technology built an automated student admissions and application review portal for Adotzee Education, supporting 120,000+ student applications with instant verification.",
  alternates: {
    canonical: "/work/adotzee",
  },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: "https://www.webziotech.in/work/adotzee",
    siteName: "Webzio Technology",
    title: "Adotzee Online Admissions Portal Case Study | Webzio Technology",
    description:
      "Online student application and admissions portal built for higher education with automated verification workflows.",
    images: [
      {
        url: "/adotzee-platform.png",
        width: 1200,
        height: 630,
        alt: "Adotzee Admissions Platform Interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adotzee Online Admissions Portal Case Study | Webzio Technology",
    description: "Admissions portal supporting 120,000+ student applications engineered by Webzio Technology.",
    images: ["/adotzee-platform.png"],
  },
};

const adotzeeJsonLd = {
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
          name: "Adotzee Online Admissions",
          item: "https://www.webziotech.in/work/adotzee",
        },
      ],
    },
    {
      "@type": "CreativeWork",
      "@id": "https://www.webziotech.in/work/adotzee/#case-study",
      name: "Adotzee Online Admissions Portal Case Study",
      headline: "Student Admissions & Application Platform for Adotzee Education",
      creator: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
      description:
        "An online student application portal that helps applicants discover programs, submit records, and receive instant feedback.",
    },
  ],
};

export default function AdotzeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(adotzeeJsonLd) }}
      />
      {children}
    </>
  );
}
