import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Web Development Services | Custom Web Applications",
  description:
    "Webzio Technology engineers fast, responsive, and conversion-focused websites and modern web applications. From corporate websites to complex web platforms in Kerala, India and worldwide.",
  alternates: {
    canonical: "/services/web-development",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/services/web-development",
    siteName: "Webzio Technology",
    title: "Web Development Services | Custom Web Applications | Webzio Technology",
    description:
      "High-speed, SEO-optimized web development and custom web application engineering built with Next.js, React, TypeScript, and modern cloud architectures.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology Web Development Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development Services | Webzio Technology",
    description: "High-performance web applications, responsive websites, and conversion-focused web engineering.",
    images: ["/webzio-footer-logo.png"],
  },
};

const webDevJsonLd = {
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
          name: "Web Development",
          item: "https://www.webziotech.in/services/web-development",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.webziotech.in/services/web-development/#service",
      name: "Custom Web Development & Web Applications",
      serviceType: "Web Development",
      description:
        "High-performance website development, custom web applications, responsive frontends, and CMS integrations engineered by Webzio Technology.",
      provider: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "Country", name: "Global" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What technologies does Webzio use for web development?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Webzio Technology uses modern, high-performance web technologies including Next.js, React, TypeScript, Tailwind CSS, Node.js, and cloud platforms like AWS and Vercel for instant load speeds and superior SEO.",
          },
        },
        {
          "@type": "Question",
          name: "Does Webzio build custom web applications as well as websites?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. In addition to high-converting marketing and corporate websites, Webzio engineers complex web applications, customer portals, B2B platforms, and internal business tools.",
          },
        },
        {
          "@type": "Question",
          name: "Is SEO included in Webzio's web development projects?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Every website and web application engineered by Webzio is built with technical SEO best practices, structured Schema.org microdata, Core Web Vitals optimization, and semantic HTML.",
          },
        },
      ],
    },
  ],
};

export default function WebDevLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webDevJsonLd) }}
      />
      {children}
    </>
  );
}
