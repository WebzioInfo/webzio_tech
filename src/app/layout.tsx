import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WEBZIO TECH | CREATIVE DIRECTOR MODE",
  description: "Architecting the digital silk road for the next generation of industry titans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body-md selection:bg-on-background selection:text-primary-container">
        {children}
      </body>
    </html>
  );
}


