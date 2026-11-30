import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mohammed Sanoof — Entrepreneur, Founder & Technology Leader",
  description:
    "Discover Mohammed Sanoof, an entrepreneur, founder, and technology leader building ventures and digital products across business and technology.",
  alternates: {
    canonical: "/founder",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://www.webziotech.in/founder",
    siteName: "Webzio Technology",
    title: "Mohammed Sanoof — Entrepreneur, Founder & Technology Leader | Webzio Technology",
    description:
      "Discover Mohammed Sanoof, an entrepreneur, founder, and technology leader building ventures, custom software, and digital products.",
    images: [
      {
        url: "/images/founder/sanoof.jpg",
        width: 1080,
        height: 1080,
        alt: "Mohammed Sanoof — Founder of Webzio Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Sanoof — Entrepreneur, Founder & Technology Leader",
    description:
      "Discover Mohammed Sanoof, entrepreneur, founder & CEO of Webzio Technology, building ventures and digital products across business and technology.",
    images: ["/images/founder/sanoof.jpg"],
  },
};

const founderJsonLd = {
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
          name: "Founder",
          item: "https://www.webziotech.in/founder",
        },
      ],
    },
    {
      "@type": "Person",
      "@id": "https://sanoof.webziotech.in/#person",
      name: "Mohammed Sanoof",
      givenName: "Mohammed",
      familyName: "Sanoof",
      jobTitle: "Entrepreneur, Founder & CEO",
      url: "https://www.webziotech.in/founder",
      image: "https://www.webziotech.in/images/founder/sanoof.jpg",
      email: "mailto:sanoofmohammed.pvt@gmail.com",
      description:
        "Mohammed Sanoof is an entrepreneur, technology leader, and founder of Webzio Technology based in Kerala, India. Combining entrepreneurial vision with software engineering, he architects high-performance digital products and business software.",
      worksFor: {
        "@type": "Organization",
        "@id": "https://www.webziotech.in/#organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in/",
      },
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Manipal University",
        },
      ],
      sameAs: [
        "https://sanoof.webziotech.in/",
        "https://www.linkedin.com/in/sanoof",
        "https://github.com/sanoof11048",
        "https://x.com/ft_Sanoof",
        "https://www.instagram.com/bysanoof/",
        "https://dev.to/sanoof_",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kerala",
        postalCode: "676317",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Entrepreneurship",
        "Digital Product Development",
        "Technology Leadership",
        "Software Engineering",
        "C#",
        "ASP.NET Core",
        ".NET Web API",
        "Entity Framework Core",
        "SQL Server",
        "React",
        "Next.js",
        "TypeScript",
        "Enterprise ERP Architecture",
        "Manufacturing Systems",
        "Full-Stack Web Development",
      ],
    },
  ],
};

export default function FounderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(founderJsonLd) }}
      />
      {children}
    </>
  );
}
