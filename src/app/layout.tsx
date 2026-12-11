import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sagarwho.in"),
  title: "Sagar Shah | Android Build and Release Engineer | AOSP, DevOps (CI/CD), AI",
  description:
    "Android Build and Release Engineer at Logitech. AOSP build systems, CI/CD infrastructure and AI tooling, from code drop to customer release. Full-stack side projects and 10+ tech talks.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sagar Shah | Android Build and Release Engineer",
    description: "AOSP build systems, CI/CD infrastructure and AI tooling, from code drop to customer release.",
    url: "/",
    siteName: "Sagar Shah",
    locale: "en_US",
    images: [{ url: "/media/og.jpg", width: 1200, height: 630, alt: "Sagar Shah, Android Build and Release Engineer: AOSP, DevOps (CI/CD), AI" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sagar Shah | Android Build and Release Engineer",
    description: "AOSP build systems, CI/CD infrastructure and AI tooling, from code drop to customer release.",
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
  jobTitle: "Android Build and Release Engineer",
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
    "Android Open Source Project (AOSP)",
    "CI/CD",
    "Build and Release Engineering",
    "DevOps",
    "Artificial Intelligence",
    "Full-stack Development",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "International Institute of Aerospace Engineering and Management, Bangalore",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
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
