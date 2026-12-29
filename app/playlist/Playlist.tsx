"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import type { Song } from "@/lib/playlist";
import styles from "./playlist.module.css";

const EMPTY_COLOR = "#393732";
const GROOVE_GAP = 7;
const GROOVES = Array.from({ length: 31 }, (_, i) => (i + 1) * GROOVE_GAP);

const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function firstArtist(artist: string): string {
  return artist.split(/\s*[,，、;；]\s*|\s+(?:&|\/|x|×|feat\.?|ft\.?|featuring)\s+/i)[0].trim();
}

// Album links with ?i=NUMBER open the album; link to the song itself instead.
function appleSongUrl(url: string): string {
  const id = url.match(/[?&]i=(\d+)/)?.[1];
  const country = url.match(/^https?:\/\/[^/]*music\.apple\.com\/([a-z]{2})\//i)?.[1];
  return id && country ? `https://music.apple.com/${country}/song/${id}` : url;
}

function songLinks(song: Song) {
  const query = encodeURIComponent(`${song.title} ${firstArtist(song.artist)}`.trim());
  return [
    { label: "网易云音乐", lang: "zh-CN", href: `https://music.163.com/#/search/m/?s=${query}` },
    {
      label: "Apple Music",
      href: song.appleUrl ? appleSongUrl(song.appleUrl) : `https://music.apple.com/tw/search?term=${query}`,
    },
    { label: "Spotify", href: `https://open.spotify.com/search/${query}` },
  ];
}

function Record({ coverUrl }: { coverUrl: string | null }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={styles.record}>
      <svg className={styles.grooves} aria-hidden="true">
        {GROOVES.map((r) => (
          <circle key={r} cx="50%" cy="50%" r={r} />
        ))}
      </svg>
      {coverUrl && !failed && (
        // Plain img on purpose: covers load straight from cover_url.
        <img
          // Catches covers that failed before React attached onError.
          ref={(img) => {
            if (img?.complete && img.naturalWidth === 0) setFailed(true);
          }}
          className={styles.cover}
          src={coverUrl}
          alt=""
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

function SongDetail({ song }: { song: Song }) {
  return (
    <>
      <Record coverUrl={song.coverUrl} />
      <p className={styles.artist}>{song.artist}</p>
      {song.story && <p className={styles.story}>{song.story}</p>}
      <ul className={styles.links}>
        {songLinks(song).map((link) => (
          <li key={link.label}>
            <a href={link.href} lang={link.lang} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Playlist({ songs, fontClassName }: { songs: Song[]; fontClassName: string }) {
  const [selectedSlug, setSelectedSlug] = useState(songs[0]?.slug);
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const tapped = useRef<{ button: HTMLElement; top: number } | null>(null);

  const selected = songs.find((song) => song.slug === selectedSlug) ?? songs[0];
  const color = selected?.color ?? EMPTY_COLOR;
  const labels = [...new Set(songs.flatMap((song) => song.labels))];
  const visibleSongs = activeLabel ? songs.filter((song) => song.labels.includes(activeLabel)) : songs;

  // ?song= is read in the browser, not on the server.
  useIsomorphicLayoutEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("song");
    if (slug && songs.some((song) => song.slug === slug)) setSelectedSlug(slug);
  }, [songs]);

  // Colors the area shown when scrolling past the page edges.
  useEffect(() => {
    document.body.style.backgroundColor = color;
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, [color]);

  // On phones the previous song closes above the tapped title; keep the title
  // where it was tapped.
  useIsomorphicLayoutEffect(() => {
    if (!tapped.current) return;
    const { button, top } = tapped.current;
    tapped.current = null;
    if (window.matchMedia("(max-width: 900px)").matches) {
      window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: "instant" });
    }
  }, [selectedSlug]);

  function select(song: Song, button: HTMLElement) {
    if (song.slug !== selected.slug) {
      tapped.current = { button, top: button.getBoundingClientRect().top };
      setSelectedSlug(song.slug);
    }
    // Replace, not push, so Back leaves the page instead of replaying songs.
    window.history.replaceState(null, "", `/playlist?song=${encodeURIComponent(song.slug)}`);
  }

  return (
    <main className={`${fontClassName} ${styles.page}`} style={{ backgroundColor: color }}>
      <div className={styles.inner}>
        <Header variant="onColor" />

        <div className={styles.columns}>
          <header className={styles.header}>
            <h1 className={styles.heading}>Playlist</h1>
            <p className={styles.intro}>
              My favorite songs, collected over time. Most of them come with a little history: how I found them, or why they
              stuck with me. Others are here because they&apos;re good and timeless.
            </p>
            {labels.length > 0 && (
              <div className={styles.labels} role="group" aria-label="Filter songs by label">
                {[null, ...labels].map((label) => (
                  <button
                    key={label ?? "\0all"}
                    type="button"
                    className={styles.label}
                    aria-pressed={activeLabel === label}
                    onClick={() => setActiveLabel(label)}
                  >
                    {label ?? "All"}
                  </button>
                ))}
              </div>
            )}
          </header>

          {selected ? (
            <>
              <ul className={styles.songs}>
                {visibleSongs.map((song) => (
                  <li key={song.id}>
                    <button
                      type="button"
                      className={styles.title}
                      aria-pressed={song.id === selected.id}
                      onClick={(event) => select(song, event.currentTarget)}
                    >
                      {song.title}
                    </button>
                    {song.id === selected.id && (
                      <div className={styles.inlineDetail}>
                        <SongDetail song={song} />
                      </div>
                    )}
                  </li>
                ))}
              </ul>
              <section key={selected.id} className={styles.sideDetail} aria-label={selected.title}>
                <SongDetail song={selected} />
              </section>
            </>
          ) : (
            <p className={styles.empty}>No songs yet.</p>
          )}
        </div>
      </div>
    </main>
  );
}
