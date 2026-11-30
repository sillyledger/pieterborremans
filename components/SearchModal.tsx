"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type Fuse from "fuse.js";
import { MAX_QUERY_LENGTH, SEARCH_INDEX_PATH, sanitizeQuery, type SearchEntry } from "@/lib/search";

// Fired by the nav's search button (see openSearch below).
const OPEN_EVENT = "pb:open-search";
const MAX_RESULTS = 8;

export function openSearch() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function isTypingTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);
}

// Full-screen search overlay, mounted once in the root layout. Everything
// runs in the browser against /search-index.json: no search page, no
// server-rendered results, no query ever leaves the device.
export default function SearchModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [active, setActive] = useState(0);
  const [fuse, setFuse] = useState<Fuse<SearchEntry> | null>(null);
  const [loadError, setLoadError] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const loadingRef = useRef(false);

  const listId = useId();
  const titleId = useId();

  const query = sanitizeQuery(input);

  const results = useMemo(() => {
    if (!fuse || query.length === 0) return [];
    return fuse.search(query, { limit: MAX_RESULTS }).map((r) => r.item);
  }, [fuse, query]);

  const openWith = useCallback((initial?: string) => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    if (initial !== undefined) setInput(initial);
    setActive(0);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    // A ?q= / ?s= landing opened the overlay; drop the param on close so a
    // refresh doesn't reopen it. Same page, same canonical, no navigation.
    const url = new URL(window.location.href);
    if (url.searchParams.has("q") || url.searchParams.has("s")) {
      url.searchParams.delete("q");
      url.searchParams.delete("s");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    }
    restoreFocusRef.current?.focus?.();
  }, []);

  // ?q= or ?s= on any URL: open the overlay prefilled. The page itself
  // renders exactly as it would without the param.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("q") ?? params.get("s");
    if (fromUrl !== null) openWith(sanitizeQuery(fromUrl));
  }, [openWith]);

  // Global shortcuts: Cmd/Ctrl+K toggles, "/" opens (unless typing somewhere).
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) close();
        else openWith();
        return;
      }
      if (!open && e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !isTypingTarget(e.target)) {
        e.preventDefault();
        openWith();
      }
    }
    function onOpenEvent() {
      openWith();
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_EVENT, onOpenEvent);
    };
  }, [open, openWith, close]);

  // Load the index and Fuse the first time the overlay opens.
  useEffect(() => {
    if (!open || fuse || loadingRef.current) return;
    loadingRef.current = true;
    setLoadError(false);
    Promise.all([
      import("fuse.js"),
      fetch(SEARCH_INDEX_PATH).then((res) => {
        if (!res.ok) throw new Error(`Search index: ${res.status}`);
        return res.json() as Promise<SearchEntry[]>;
      }),
    ])
      .then(([{ default: FuseCtor }, entries]) => {
        setFuse(
          new FuseCtor(entries, {
            keys: [
              { name: "title", weight: 0.6 },
              { name: "excerpt", weight: 0.25 },
              { name: "categoryName", weight: 0.15 },
            ],
            threshold: 0.35,
            ignoreLocation: true,
            minMatchCharLength: 2,
          })
        );
      })
      .catch(() => setLoadError(true))
      .finally(() => {
        loadingRef.current = false;
      });
  }, [open, fuse]);

  // While open: focus the input and lock page scroll.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    inputRef.current?.select();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  // Keep the highlighted result in view.
  useEffect(() => {
    if (!open) return;
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, open, listId]);

  function go(entry: SearchEntry) {
    setOpen(false);
    router.push(`/blog/${entry.slug}`);
  }

  function onDialogKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === "ArrowDown" && results.length > 0) {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
      return;
    }
    if (e.key === "ArrowUp" && results.length > 0) {
      e.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
      return;
    }
    if (e.key === "Enter" && e.target === inputRef.current && results[active]) {
      e.preventDefault();
      go(results[active]);
      return;
    }
    // Focus trap: Tab cycles within the dialog.
    if (e.key === "Tab" && dialogRef.current) {
      // Only elements Tab actually reaches: result links are tabIndex -1
      // (arrow keys drive them), so they must not count as first/last.
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled])')
      ).filter((el) => el.tabIndex >= 0 && el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  if (!open) return null;

  const showResults = query.length > 0 && results.length > 0;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      onKeyDown={onDialogKeyDown}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="fixed inset-0 z-50 overflow-y-auto bg-bg/95 backdrop-blur-sm"
    >
      <div className="max-w-[750px] mx-auto px-7 pt-9 pb-14">
        <div className="flex items-center justify-between mb-10">
          <h2 id={titleId} className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-ink/40">
            Search posts
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="flex items-center justify-center h-9 w-9 -mr-1.5 text-ink/70 hover:text-ink transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <input
          ref={inputRef}
          type="search"
          value={input}
          onChange={(e) => setInput(e.target.value.slice(0, MAX_QUERY_LENGTH))}
          maxLength={MAX_QUERY_LENGTH}
          placeholder="Search posts"
          aria-label="Search posts"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={showResults}
          aria-controls={listId}
          aria-activedescendant={showResults ? `${listId}-${active}` : undefined}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          className="w-full bg-transparent border-b border-white/10 focus:border-gold/60 outline-none pb-4 font-heading text-[22px] sm:text-[26px] text-ink placeholder:text-ink/25 transition-colors [&::-webkit-search-cancel-button]:hidden"
        />

        <div className="mt-4 hidden sm:flex items-center gap-4 font-mono text-[11px] text-ink/30 tracking-[0.04em]">
          <span>↑↓ to move</span>
          <span>↵ to open</span>
          <span>esc to close</span>
        </div>

        <div aria-live="polite" className="mt-6">
          {loadError && (
            <p className="py-6 text-[13px] text-ink/40">Search couldn&apos;t load. Try again in a moment.</p>
          )}
          {!loadError && query.length > 0 && !fuse && (
            <p className="py-6 text-[13px] text-ink/40">Loading…</p>
          )}
          {!loadError && fuse && query.length > 0 && results.length === 0 && (
            <p className="py-6 text-[13px] text-ink/40">
              No posts match &ldquo;{query}&rdquo;. Try a different word, or{" "}
              <a href="/blog" className="underline decoration-dotted underline-offset-4 hover:text-ink/70 transition-colors">
                browse all posts
              </a>
              .
            </p>
          )}
        </div>

        <ul id={listId} role="listbox" aria-label="Search results" hidden={!showResults}>
          {showResults &&
            results.map((entry, i) => (
              <li
                key={entry.slug}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                className={i !== results.length - 1 ? "border-b border-white/10" : ""}
              >
                <a
                  href={`/blog/${entry.slug}`}
                  tabIndex={-1}
                  onMouseMove={() => setActive(i)}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                    e.preventDefault();
                    go(entry);
                  }}
                  className={`block -mx-3 px-3 py-4 rounded-md transition-colors ${
                    i === active ? "bg-white/[0.04]" : ""
                  }`}
                >
                  <div className="flex items-center gap-3 font-mono text-[11px] text-ink/40 mb-1.5">
                    <span>{entry.date}</span>
                    {entry.categoryName && (
                      <span className="tracking-[0.06em] uppercase text-gold/70">{entry.categoryName}</span>
                    )}
                  </div>
                  <div className={`font-heading font-semibold text-[17px] sm:text-[19px] ${i === active ? "text-ink" : "text-ink/80"}`}>
                    {entry.title}
                  </div>
                </a>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
