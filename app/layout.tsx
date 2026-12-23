import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import SearchModal from "@/components/SearchModal";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

// The Footer (rendered on every page) shows live category counts from
// Supabase, so even otherwise-static pages regenerate at most once a day.
export const revalidate = 86400;

const GA_MEASUREMENT_ID = "G-QGDD5MLN6M";

// Fonts are stored in app/fonts (from the @fontsource packages), so builds
// don't download anything. The open-sans and reddit-mono files are variable
// fonts: one file covers every weight listed.
const openSans = localFont({
  src: [
    { path: "./fonts/open-sans-latin-wght-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/open-sans-latin-wght-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/open-sans-latin-wght-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/open-sans-latin-wght-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/open-sans-latin-wght-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
  declarations: [
    { prop: "font-family", value: "Open Sans" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
    },
  ],
});

const redditMono = localFont({
  src: [
    { path: "./fonts/reddit-mono-latin-wght-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/reddit-mono-latin-wght-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/reddit-mono-latin-wght-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  declarations: [
    { prop: "font-family", value: "Reddit Mono" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
    },
  ],
});

const firaSans = localFont({
  src: [
    { path: "./fonts/fira-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/fira-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/fira-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
  declarations: [
    { prop: "font-family", value: "Fira Sans" },
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
    },
  ],
});

// Pinyin letters (ā, ī, ū) in posts and on /creator. Same family names as
// above; only downloaded on pages that contain these letters.
const openSansExt = localFont({
  src: [
    { path: "./fonts/open-sans-latin-ext-wght-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/open-sans-latin-ext-wght-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/open-sans-latin-ext-wght-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/open-sans-latin-ext-wght-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/open-sans-latin-ext-wght-normal.woff2", weight: "800", style: "normal" },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Open Sans" },
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
    },
  ],
});

const redditMonoExt = localFont({
  src: [
    { path: "./fonts/reddit-mono-latin-ext-wght-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/reddit-mono-latin-ext-wght-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/reddit-mono-latin-ext-wght-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    { prop: "font-family", value: "Reddit Mono" },
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
    },
  ],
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
