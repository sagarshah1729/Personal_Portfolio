import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sagarwho.in"),
  title: "Sagar Shah — Aerospace Engineer & Software Architect | OS, CI/CD, AI",
  description:
    "Aerospace engineer building operating systems, CI/CD infrastructure, fullstack products and AI for businesses. Founder of Cosmic-OS, Senior Android Build & Release Engineer at Logitech, 10+ tech talks.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sagar Shah — Aerospace Engineer & Software Architect",
    description:
      "Release pipelines, OS development, CI/CD infrastructure, fullstack & AI for businesses.",
    url: "/",
    siteName: "Sagar Shah",
    locale: "en_US",
    images: [{ url: "/media/og.jpg", width: 1200, height: 630, alt: "Sagar Shah — Aerospace Engineer & Software Architect" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sagar Shah — Aerospace Engineer & Software Architect",
    description: "Release pipelines, OS development, CI/CD infrastructure, fullstack & AI for businesses.",
    images: ["/media/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#070b14",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sagar Shah",
  url: "https://sagarwho.in",
  jobTitle: "Senior Android Build and Release Engineer",
  worksFor: { "@type": "Organization", name: "Logitech" },
  address: { "@type": "PostalAddress", addressLocality: "Surat", addressCountry: "IN" },
  email: "mailto:sagarshah2326@gmail.com",
  sameAs: [
    "https://www.linkedin.com/in/sagarshah1729",
    "https://www.instagram.com/sagar_1729",
    "https://github.com/sagarshah1729",
    "https://t.me/sagarshah1729",
  ],
  knowsAbout: [
    "Aerospace Engineering",
    "Android Open Source Project (AOSP)",
    "CI/CD",
    "Build and Release Engineering",
    "Fullstack Development",
    "Artificial Intelligence",
    "Operating System Development",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "International Institute of Aerospace Engineering and Management, Bangalore",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={plexMono.variable}>
      {/* suppressHydrationWarning: browser extensions (ColorZilla etc.) inject
          attributes into <body> before React hydrates — harmless, not ours */}
      <body className="antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
