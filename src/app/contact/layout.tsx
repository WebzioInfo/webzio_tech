import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us — Start a Project",
  description:
    "Get in touch with Webzio Technology. Tell us about your software development, web engineering, AI solutions, or ERP project needs. Based in Kerala, India, serving clients worldwide.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/contact",
    siteName: "Webzio Technology",
    title: "Contact Us — Start a Project | Webzio Technology",
    description:
      "Get in touch with Webzio Technology. Start a conversation about your software, website, AI, or digital product project.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Contact Webzio Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — Start a Project | Webzio Technology",
    description:
      "Get in touch with Webzio Technology. Start a conversation about your software, website, AI, or digital product project.",
    images: ["/webzio-footer-logo.png"],
  },
};

const contactJsonLd = {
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
          name: "Contact",
          item: "https://www.webziotech.in/contact",
        },
      ],
    },
    {
      "@type": "ContactPage",
      "@id": "https://www.webziotech.in/contact/#webpage",
      url: "https://www.webziotech.in/contact",
      name: "Contact Webzio Technology",
      description: "Direct contact channels and project inquiry form for Webzio Technology.",
      mainEntity: {
        "@type": "Organization",
        name: "Webzio Technology",
        url: "https://www.webziotech.in",
        email: "webzio.info@gmail.com",
        telephone: "+91-808986442",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-808986442",
          contactType: "customer service",
          email: "webzio.info@gmail.com",
          availableLanguage: ["English", "Malayalam", "Hindi"],
        },
        address: {
          "@type": "PostalAddress",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
      },
    },
  ],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  );
}
