// Shared by the search index route (server) and the search overlay (client).
// Keep this file free of server-only imports: the overlay bundles it.

export const SEARCH_INDEX_PATH = "/search-index.json";
export const MAX_QUERY_LENGTH = 100;

// One entry per published post. Deliberately no post body: the index is
// fetched by every visitor who opens search, so it stays small.
export interface SearchEntry {
  title: string;
  slug: string;
  excerpt: string;
  category: string; // slug, e.g. "thinking"
  categoryName: string; // display name, e.g. "Thinking"
  date: string; // already formatted, e.g. "Nov 20, 2026"
}

// Control characters (incl. newlines/tabs) are dropped, whitespace collapsed,
// and the result capped. The query only ever runs against the local index:
// it is never sent to a server or stored.
export function sanitizeQuery(raw: string): string {
  return raw
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_QUERY_LENGTH);
}
