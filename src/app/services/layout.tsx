import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software & Digital Product Engineering Services",
  description:
    "Explore Webzio Technology's core capabilities: custom AI solutions, SaaS multi-tenant development, custom enterprise software, website development, ERP systems, workflow automation, cloud infrastructure, and technical SEO.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/services",
    siteName: "Webzio Technology",
    title: "Software & Digital Product Engineering Services | Webzio Technology",
    description:
      "Explore Webzio Technology's core capabilities: AI solutions, SaaS multi-tenant platforms, custom software, high-speed websites, ERP systems, business automation, and cloud deployments.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software & Digital Product Engineering Services | Webzio Technology",
    description:
      "AI solutions, SaaS platforms, custom software, high-converting websites, ERP systems, workflow automation, and cloud deployments.",
    images: ["/webzio-footer-logo.png"],
  },
};

const servicesJsonLd = {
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
      ],
    },
    {
      "@type": "ItemList",
      name: "Webzio Technology Engineering Services",
      description: "Comprehensive software and digital product engineering services offered by Webzio Technology.",
      itemListElement: [
        {
          "@type": "Service",
          position: 1,
          name: "AI Solutions",
          serviceType: "Artificial Intelligence Development",
          description: "Build intelligent AI solutions that automate repetitive work, virtual assistants, workflow automation, and custom model integrations.",
          provider: {
            "@type": "Organization",
            name: "Webzio Technology",
            url: "https://www.webziotech.in",
          },
        },
        {
          "@type": "Service",
          position: 2,
          name: "SaaS Development",
          serviceType: "Cloud-Native SaaS Engineering",
          description: "Launch scalable cloud platforms with secure architecture, automated subscription billing, multi-tenancy, and high-performance infrastructure.",
          provider: {
            "@type": "Organization",
            name: "Webzio Technology",
            url: "https://www.webziotech.in",
          },
        },
        {
          "@type": "Service",
          position: 3,
          name: "Custom Software",
          serviceType: "Custom Software Development",
          description: "Tailored business software, legacy system modernization, high-throughput APIs, operational tools, and enterprise data architecture.",
          provider: {
            "@type": "Organization",
            name: "Webzio Technology",
            url: "https://www.webziotech.in",
          },
        },
        {
          "@type": "Service",
          position: 4,
          name: "Website Development",
          serviceType: "High-Performance Web Development",
          description: "Fast, modern, SEO-ready websites and web apps that establish trust, generate qualified leads, and deliver high conversion rates.",
          provider: {
            "@type": "Organization",
            name: "Webzio Technology",
            url: "https://www.webziotech.in",
          },
        },
        {
          "@type": "Service",
          position: 5,
          name: "ERP Solutions",
          serviceType: "Enterprise Resource Planning (ERP)",
          description: "Custom ERP systems unifying manufacturing, inventory, finance, HR, sales, and business intelligence into one connected platform.",
          provider: {
            "@type": "Organization",
            name: "Webzio Technology",
            url: "https://www.webziotech.in",
          },
        },
        {
          "@type": "Service",
          position: 6,
          name: "Business Automation",
          serviceType: "Workflow & API Automation",
          description: "Replace repetitive manual work with automated workflows, cross-platform integrations, and real-time data synchronization.",
          provider: {
            "@type": "Organization",
            name: "Webzio Technology",
            url: "https://www.webziotech.in",
          },
        },
        {
          "@type": "Service",
          position: 7,
          name: "Cloud Deployment",
          serviceType: "DevOps & Cloud Infrastructure",
          description: "Deploy applications with secure, scalable cloud infrastructure, CI/CD automated deployment pipelines, 24/7 monitoring, and high availability.",
          provider: {
            "@type": "Organization",
            name: "Webzio Technology",
            url: "https://www.webziotech.in",
          },
        },
        {
          "@type": "Service",
          position: 8,
          name: "SEO & Digital Growth",
          serviceType: "Technical SEO & Generative Engine Optimization",
          description: "Technical SEO audits, search intent optimization, Schema.org microdata integration, Core Web Vitals optimization, and generative engine optimization (GEO).",
          provider: {
            "@type": "Organization",
            name: "Webzio Technology",
            url: "https://www.webziotech.in",
          },
        },
      ],
    },
  ],
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      {children}
    </>
  );
}
