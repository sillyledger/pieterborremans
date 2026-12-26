import type { Metadata } from "next";
import localFont from "next/font/local";
import Playlist from "./Playlist";
import { getSongs } from "@/lib/playlist";

// Static, like the rest of the site, but refreshed hourly: the
// /api/revalidate webhook only covers blog posts.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Playlist",
  description: "Songs I like and how I found them.",
  alternates: { canonical: "/playlist" },
};

// Declared here, not in the root layout, so only this page loads them.
// Files come from the @fontsource packages.
const serif = localFont({
  src: "../fonts/hedvig-letters-serif-latin-400-normal.woff2",
  weight: "400",
  variable: "--playlist-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const sans = localFont({
  src: "../fonts/instrument-sans-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--playlist-sans",
  display: "swap",
});

// Accented letters outside basic Latin (ā, ő, ş); downloaded only when used.
const serifExt = localFont({
  src: "../fonts/hedvig-letters-serif-latin-ext-400-normal.woff2",
  weight: "400",
  variable: "--playlist-serif-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-024F,U+02C7,U+02DD,U+1E00-1EFF" }],
});

const sansExt = localFont({
  src: "../fonts/instrument-sans-latin-ext-wght-normal.woff2",
  weight: "400 700",
  variable: "--playlist-sans-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-024F,U+02C7,U+02DD,U+1E00-1EFF" }],
});

export default async function PlaylistPage() {
  const songs = await getSongs();

  return (
    <Playlist
      songs={songs}
      fontClassName={`${serif.variable} ${sans.variable} ${serifExt.variable} ${sansExt.variable}`}
    />
  );
}
