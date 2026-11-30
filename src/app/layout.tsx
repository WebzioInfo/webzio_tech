import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#2D151F",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.webziotech.in"),
  title: {
    default: "Webzio Technology | Digital Product Engineering & Software Development",
    template: "%s | Webzio Technology",
  },
  description:
    "Webzio Technology is a digital product engineering and custom software development company in Kerala, India. We build high-performance web applications, scalable software platforms and intelligent business solutions.",
  applicationName: "Webzio Technology",
  authors: [{ name: "Webzio Technology", url: "https://www.webziotech.in" }],
  creator: "Webzio Technology",
  publisher: "Webzio Technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "Webzio Technology",
    "Webzio",
    "Webzio Tech",
    "web development company",
    "website development company",
    "web design company",
    "custom software development",
    "software development company",
    "mobile app development",
    "AI development company",
    "AI solutions company",
    "digital product development",
    "digital product engineering",
    "custom web application development",
    "web development company Kerala",
    "software development company Kerala",
    "web design company Kerala",
    "software company Kerala",
    "AI development company Kerala",
    "web development company India",
    "software development company India",
    "SaaS development",
    "ERP solutions",
    "Mohammed Sanoof",
    "Mohammed Sanoof Webzio",
    "Webzio Founder",
    "Aquzio",
    "BillAura",
    "ZioTools",
    "SyncMie",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.webziotech.in/",
    siteName: "Webzio Technology",
    title: "Webzio Technology | Digital Product Engineering & Software Development",
    description:
      "Webzio Technology is a digital product engineering and custom software development company in Kerala, India. We build high-performance web applications, scalable software platforms and intelligent business solutions.",
    images: [
      {
        url: "/webzio-footer-logo.png",
        width: 1200,
        height: 630,
        alt: "Webzio Technology — Digital Product Engineering & Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Webzio Technology | Digital Product Engineering & Software Development",
    description:
      "Webzio Technology is a digital product engineering and custom software development company in Kerala, India. We build high-performance web applications, scalable software platforms and intelligent business solutions.",
    images: ["/webzio-footer-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

const jsonLdGlobal = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.webziotech.in/#organization",
      name: "Webzio Technology",
      legalName: "Webzio Technology",
      url: "https://www.webziotech.in",
      logo: {
        "@type": "ImageObject",
        "@id": "https://www.webziotech.in/#logo",
        url: "https://www.webziotech.in/webzio-footer-logo.png",
        contentUrl: "https://www.webziotech.in/webzio-footer-logo.png",
        caption: "Webzio Technology Logo",
      },
      image: "https://www.webziotech.in/webzio-footer-logo.png",
      description:
        "Webzio Technology is a digital product engineering and custom software development company based in Kerala, India. We build high-performance web applications, custom SaaS platforms, AI-driven solutions, and enterprise ERP systems.",
      email: "webzio.info@gmail.com",
      telephone: "+91-808986442",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      areaServed: [
        {
          "@type": "Country",
          name: "India",
        },
        {
          "@type": "Country",
          name: "United Arab Emirates",
        },
        {
          "@type": "Country",
          name: "Global",
        },
      ],
      sameAs: [
        "https://www.instagram.com/webzio.tech/",
        "https://sanoof.webziotech.in/",
        "https://www.linkedin.com/in/sanoof",
        "https://github.com/sanoof11048",
        "https://x.com/ft_Sanoof",
      ],
      founder: {
        "@type": "Person",
        "@id": "https://sanoof.webziotech.in/#person",
        name: "Mohammed Sanoof",
        jobTitle: "Entrepreneur, Founder & CEO",
        url: "https://www.webziotech.in/founder",
      },
      knowsAbout: [
        "Digital Product Engineering",
        "Custom Software Development",
        "Web Development",
        "Artificial Intelligence Solutions",
        "SaaS Architecture",
        "Enterprise Resource Planning (ERP)",
        "Cloud Deployment",
        "Workflow Automation",
        "Entrepreneurship",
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
        "Mohammed Sanoof is an entrepreneur, technology leader, and the founder & CEO of Webzio Technology based in Kerala, India. He builds digital ventures, enterprise software solutions, and high-performance digital products.",
      worksFor: {
        "@type": "Organization",
        "@id": "https://www.webziotech.in/#organization",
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
      knowsAbout: [
        "Entrepreneurship",
        "Digital Product Engineering",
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
        "Full-Stack Web Development",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://aquzio.webziotech.in/#software",
      name: "Aquzio ERP",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      url: "https://aquzio.webziotech.in/",
      author: {
        "@id": "https://www.webziotech.in/#organization",
      },
      description:
        "Industrial enterprise management system and manufacturing execution platform built for packaged drinking water plants and 20L bottling operations.",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://billaura.webziotech.in/#software",
      name: "BillAura",
      applicationCategory: "FinancialApplication",
      operatingSystem: "Any",
      url: "https://billaura.webziotech.in/",
      author: {
        "@id": "https://www.webziotech.in/#organization",
      },
      description:
        "High-performance billing automation and financial invoicing engine engineered to eliminate monthly reconciliation lockups.",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://ziotools.webziotech.in/#software",
      name: "ZioTools",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      url: "https://ziotools.webziotech.in/",
      author: {
        "@id": "https://www.webziotech.in/#organization",
      },
      description:
        "Privacy-first web utilities platform featuring 97+ client-side tools executing with zero server uploads and offline PWA capability.",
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
        "Smart contactless NFC business cards and digital networking platform with interactive 3D Live Design Studio.",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.webziotech.in/#website",
      url: "https://www.webziotech.in",
      name: "Webzio Technology",
      description: "Digital Product Engineering & Custom Software Development",
      publisher: {
        "@id": "https://www.webziotech.in/#organization",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://www.webziotech.in/#localbusiness",
      name: "Webzio Technology",
      url: "https://www.webziotech.in",
      logo: "https://www.webziotech.in/webzio-footer-logo.png",
      image: "https://www.webziotech.in/webzio-footer-logo.png",
      description:
        "Technology company and software development firm providing web engineering, custom software, SaaS development, and AI solutions in Kerala, India.",
      email: "webzio.info@gmail.com",
      telephone: "+91-808986442",
      address: {
        "@type": "PostalAddress",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      priceRange: "$$",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGlobal) }}
        />
      </head>
      <body className="font-body-md selection:bg-on-background selection:text-primary-container">
        {children}
      </body>
    </html>
  );
}



