import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mohammed Sanoof — Founder & Lead Software Engineer",
  description:
    "Meet Mohammed Sanoof, founder and lead software engineer of Webzio Technology. Discover his engineering philosophy, .NET and React systems architecture, enterprise ERP platforms, and digital product ventures.",
  alternates: {
    canonical: "/founder",
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://www.webziotech.in/founder",
    siteName: "Webzio Technology",
    title: "Mohammed Sanoof — Founder & Lead Software Engineer | Webzio Technology",
    description:
      "Mohammed Sanoof is the founder and lead software engineer of Webzio Technology. Explore his background in .NET backend engineering, full-stack architecture, and enterprise software.",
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
    title: "Mohammed Sanoof — Founder & Lead Software Engineer",
    description:
      "Founder and lead software engineer at Webzio Technology. Specializing in high-performance .NET backends, React applications, and enterprise ERP systems.",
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
      jobTitle: "Founder & Lead Software Engineer",
      url: "https://www.webziotech.in/founder",
      image: "https://www.webziotech.in/images/founder/sanoof.jpg",
      email: "mailto:sanoofmohammed.pvt@gmail.com",
      description:
        "Mohammed Sanoof is a software engineer and the founder of Webzio Technology based in Kerala, India. He architects high-throughput .NET Core backends, enterprise ERP systems, and modern digital web platforms.",
      worksFor: {
        "@type": "Organization",
        "@id": "https://www.webziotech.in/#organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in/",
      },
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Manipal University Jaipur",
        },
        {
          "@type": "EducationalOrganization",
          name: "GHSS Peruvallur",
        },
        {
          "@type": "EducationalOrganization",
          name: "Khuthubuzzaman English Medium High School",
        },
      ],
      sameAs: [
        "https://sanoof.webziotech.in/",
        "https://www.linkedin.com/in/sanoof",
        "https://github.com/sanoof11048",
        "https://x.com/ft_Sanoof",
        "https://www.instagram.com/ft.sanoof",
        "https://dev.to/sanoof_",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kerala",
        postalCode: "676317",
        addressCountry: "IN",
      },
      knowsAbout: [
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
