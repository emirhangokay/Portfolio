import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Your Name — Backend Developer",
  description:
    "Backend Developer & Software Engineer. Node.js, Python, PHP.",
  keywords: [
    "Your Name",
    "Backend Developer",
    "Node.js",
    "Python",
    "PHP",
    "Software Engineer",
    "Turkey",
  ],
  authors: [{ name: "Your Name", url: "https://github.com/yourusername" }],
  creator: "Your Name",
  openGraph: {
    title: "Your Name — Backend Developer",
    description:
      "Backend Developer & Software Engineer. Node.js, Python, PHP.",
    type: "website",
    locale: "tr_TR",
    siteName: "Your Name Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Your Name — Backend Developer",
    description:
      "Backend Developer & Software Engineer. Node.js, Python, PHP.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0A0A0F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-background text-text-primary antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
