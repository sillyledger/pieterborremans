import type { Metadata } from "next";
import Script from "next/script";
import { Open_Sans, Reddit_Mono, Fira_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

// The Footer (rendered on every page) shows live category counts from
// Supabase, so even otherwise-static pages regenerate at most once a day.
export const revalidate = 86400;

const GA_MEASUREMENT_ID = "G-QGDD5MLN6M";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
});

const redditMono = Reddit_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "800"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Pieter Borremans | Content creator, blogger, and entrepreneur",
  description:
    "Pieter Borremans is a writer, content creator, and founder based in Taichung, Taiwan and London, UK. He writes about entrepreneurship, independent business-building, and the unfiltered reality of creating things online.",
  metadataBase: new URL(SITE_URL),
  // Self-referencing canonical on every page (pages that set their own
  // override it). Resolved from the path only, so ?q= / ?s= search links
  // and any other query string always point back to the clean URL.
  alternates: { canonical: "./" },
};

// Canonical entity graph — same @id as ryokagroup.com/founder, indiehacker.blog/about,
// and echoroom.xyz/about, so Google treats all four as describing the same Person.
// Keep sameAs, jobTitle, and description in sync across all four sites.
// Last synced 2026-12-18: Taichung and London, new LinkedIn URL.
// Site-wide (root layout) rather than page-specific: this is static, universal
// identity data, not page content — same category as Organization schema.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://ryokagroup.com/founder#pieter",
  name: "Pieter Borremans",
  givenName: "Pieter",
  familyName: "Borremans",
  jobTitle: "Writer, Content Creator, Founder",
  description:
    "Pieter Borremans is a writer, content creator, and founder with over two decades of experience in business, digital strategy, and content. Born in Asia and raised in Brussels, he writes about entrepreneurship, independent business-building, and the unfiltered reality of creating things online.",
  url: SITE_URL,
  image: `${SITE_URL}/images/pieter-borremans-writer.png`,
  birthPlace: {
    "@type": "Place",
    name: "Indonesia",
  },
  nationality: {
    "@type": "Country",
    name: "Belgium",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "KdG University College",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Antwerp",
      addressCountry: "BE",
    },
  },
  homeLocation: [
    { "@type": "Place", name: "Taichung, Taiwan" },
    { "@type": "Place", name: "London, United Kingdom" },
  ],
  worksFor: [
    {
      "@type": "Organization",
      "@id": "https://ryokagroup.com/#organization",
      name: "Ryoka Group",
    },
    {
      "@type": "Organization",
      "@id": "https://point7.be/#organization",
      name: "Point7",
      url: "https://point7.be",
      parentOrganization: {
        "@type": "Organization",
        "@id": "https://ryokagroup.com/#organization",
        name: "Ryoka Group",
        url: "https://ryokagroup.com",
      },
    },
  ],
  sameAs: [
    "https://ryokagroup.com/founder",
    "https://www.indiehacker.blog",
    "https://echoroom.xyz/about",
    "https://ryokagroup.com",
    "https://point7.be",
    "https://www.linkedin.com/in/pieterborremans/",
    "https://medium.com/@borremanspieter",
    "https://www.youtube.com/@PieterBorremans",
    "https://github.com/sillyledger",
    "https://www.pinterest.com/borremanspieter",
    "https://pieter.tw",
    "https://www.f6s.com/member/pieterborremans",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} ${redditMono.variable} ${firaSans.variable} font-sans bg-bg text-ink antialiased`}>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
        <Footer />
        <SearchModal />
      </body>
    </html>
  );
}
