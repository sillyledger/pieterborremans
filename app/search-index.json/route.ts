import { categories, getPosts } from "@/lib/posts";
import type { SearchEntry } from "@/lib/search";

// Static file-like route: built once, regenerated at most daily or on demand
// by /api/revalidate (which lists this path). It takes no input at all, so
// there is nothing for a crawler or bot to vary.
export const dynamic = "force-static";
export const revalidate = 86400;

export async function GET() {
  // getPosts() already filters to target_site = pieterborremans.com and
  // status = published, newest first.
  const posts = await getPosts();

  const index: SearchEntry[] = posts.map((post) => ({
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    category: post.category,
    categoryName: categories.find((c) => c.slug === post.category)?.name ?? "",
    date: post.date,
  }));

  return Response.json(index, {
    headers: {
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
