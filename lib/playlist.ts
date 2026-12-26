import { supabase } from "./supabase";

export interface Song {
  id: string;
  title: string;
  artist: string;
  slug: string;
  coverUrl: string | null;
  color: string;
  appleUrl: string | null;
  labels: string[];
  story: string;
}

const DEFAULT_COLOR = "#393732";

// Accepts a Postgres array or a comma-separated string.
function parseLabels(value: unknown): string[] {
  const list = Array.isArray(value) ? value : typeof value === "string" ? value.split(/[,，]/) : [];
  return [...new Set(list.map((label) => String(label).trim()).filter(Boolean))];
}

export async function getSongs(): Promise<Song[]> {
  const { data, error } = await supabase
    .from("playlist_songs")
    .select("id, title, artist, slug, cover_url, color, apple_url, labels, story, position")
    .order("position", { ascending: true });

  if (error || !data) {
    // Throw rather than returning [] (same as getPosts): the build fails, or
    // ISR keeps serving the last good page.
    throw new Error(`Failed to fetch playlist songs: ${error?.message ?? "no data"}`);
  }

  return data.map((row) => ({
    id: String(row.id),
    title: row.title ?? "",
    artist: row.artist ?? "",
    slug: row.slug || String(row.id),
    coverUrl: row.cover_url?.trim() || null,
    color: row.color?.trim() || DEFAULT_COLOR,
    appleUrl: row.apple_url?.trim() || null,
    labels: parseLabels(row.labels),
    story: row.story?.trim() ?? "",
  }));
}
