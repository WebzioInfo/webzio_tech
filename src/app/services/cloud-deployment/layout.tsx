import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cloud Deployment & DevOps Infrastructure Services",
  description:
    "Webzio Technology provides cloud deployment, automated CI/CD pipelines, container orchestration, high availability hosting, and 24/7 server infrastructure management.",
  alternates: {
    canonical: "/services/cloud-deployment",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/services/cloud-deployment",
    siteName: "Webzio Technology",
    title: "Cloud Deployment & DevOps Services | Webzio Technology",
    description:
      "Deploy mission-critical applications with AWS, Docker, Kubernetes, automated CI/CD, and zero-downtime cloud infrastructure.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology Cloud Deployment Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cloud Deployment & DevOps Services | Webzio Technology",
    description: "Cloud infrastructure, automated CI/CD pipelines, and high-availability hosting.",
    images: ["/webzio-footer-logo.png"],
  },
};

const cloudJsonLd = {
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
          name: "Cloud Deployment",
          item: "https://www.webziotech.in/services/cloud-deployment",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.webziotech.in/services/cloud-deployment/#service",
      name: "Cloud Deployment & DevOps Infrastructure",
      serviceType: "Cloud Engineering",
      description:
        "High-availability cloud setup, automated CI/CD deployment pipelines, containerized architectures, and performance optimization on AWS, Docker, and Kubernetes.",
      provider: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
      },
    },
  ],
};

export default function CloudDeploymentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cloudJsonLd) }}
      />
      {children}
    </>
  );
}
