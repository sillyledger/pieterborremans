import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import AuthorBioBox from "@/components/AuthorBioBox";
import NewsletterForm from "@/components/NewsletterForm";
import CoachingCta from "@/components/CoachingCta";
import { getPosts, getPostBySlug, categories } from "@/lib/posts";
import { findSeriesForPost } from "@/lib/series";

// Converts a normal open.spotify.com link (episode/track/show/etc) into the
// /embed/ version that can actually be dropped into an iframe.
function getSpotifyEmbedUrl(url: string): string | null {
  const match = url.match(/open\.spotify\.com\/(episode|track|show|album|playlist)\/([a-zA-Z0-9]+)/);
  if (!match) return null;
  const [, type, id] = match;
  return `https://open.spotify.com/embed/${type}/${id}`;
}

// Static, regenerated at most once a day (or on demand via /api/revalidate).
export const revalidate = 86400;

// dynamicParams stays true (the default) so a post published after the last
// deploy is served without a redeploy. Unknown slugs hit notFound() below;
// that 404 is cached once per path and, with no site-wide revalidation in
// /api/revalidate, stays cached for the full revalidate window.
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Pieter Borremans`,
    description: post.excerpt,
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const category = categories.find((c) => c.slug === post.category);
  const inSeries = findSeriesForPost(post.slug);

  return (
    <main className="min-h-screen">
      <div className="max-w-[750px] mx-auto px-7 pt-9 pb-16">
        {/* Nav */}
        <Header active="Blog" />

        <Link
          href="/blog"
          className="font-mono text-[11px] tracking-[0.06em] text-ink/40 hover:text-ink/70 transition-colors inline-flex items-center gap-1.5 mb-7"
        >
          &larr; Back to blog
        </Link>

        <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-gold mb-3.5">
          <span>{category?.name ?? post.category}</span>
          <span className="text-ink/25">&middot;</span>
          <span className="text-ink/45">{post.date}</span>
          <span className="text-ink/25">&middot;</span>
          <span className="text-ink/45">{post.readTime}</span>
        </div>

        <h1 className="font-heading text-[34px] font-normal leading-[1.4] tracking-[-0.005em] mb-8 max-w-[620px]">
          {post.title}
        </h1>

        {post.spotifyUrl && getSpotifyEmbedUrl(post.spotifyUrl) && (
          <iframe
            src={getSpotifyEmbedUrl(post.spotifyUrl)!}
            width="100%"
            height="152"
            style={{ borderRadius: "12px", maxWidth: "620px" }}
            className="mb-8"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        )}

        {inSeries && (
          <Link
            href={`/series/${inSeries.series.slug}`}
            className="block font-mono text-[12px] text-ink/50 hover:text-ink/70 transition-colors mb-6 max-w-[620px]"
          >
            Part {inSeries.part}
            {inSeries.total !== undefined && ` of ${inSeries.total}`} in{" "}
            <span className="text-ink">{inSeries.series.title}</span>
          </Link>
        )}

        {/* Real post content is HTML from Ryoka OS, so it's rendered directly
            rather than mapped as plain paragraphs. The [&_x] classes style
            the tags that come out of the editor (p, a, strong, em, lists, headings). */}
        <div
          className="text-[18px] leading-[1.75] text-ink/85
            [&_p]:max-w-[620px] [&_p]:mb-[18px] [&_p:last-child]:mb-0
            [&_a]:text-gold [&_a]:underline [&_a]:decoration-dotted [&_a]:decoration-gold/50 [&_a]:underline-offset-4 hover:[&_a]:decoration-gold
            [&_strong]:text-ink [&_strong]:font-semibold [&_em]:italic
            [&_h2]:font-heading [&_h2]:text-[26px] [&_h2]:font-normal [&_h2]:leading-[1.3] [&_h2]:tracking-[-0.005em] [&_h2]:text-ink [&_h2]:max-w-[620px] [&_h2]:mt-11 [&_h2]:mb-4
            [&_h3]:font-heading [&_h3]:text-[21px] [&_h3]:font-normal [&_h3]:leading-[1.35] [&_h3]:text-ink [&_h3]:max-w-[620px] [&_h3]:mt-9 [&_h3]:mb-3
            [&_h2:first-child]:mt-0 [&_h3:first-child]:mt-0
            [&_ul]:max-w-[620px] [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-[18px]
            [&_ol]:max-w-[620px] [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-[18px]
            [&_li]:mb-1.5
            [&_img]:relative [&_img]:left-1/2 [&_img]:-translate-x-1/2 [&_img]:w-screen [&_img]:max-w-[840px] [&_img]:rounded-xl [&_img]:my-8
            [&_table]:w-full [&_table]:max-w-[620px] [&_table]:table-fixed [&_table]:border-collapse [&_table]:mt-7 [&_table]:mb-8 [&_table]:text-[16px] [&_table]:leading-[1.5]
            [&_th]:px-4 [&_th]:py-3 [&_th]:text-left [&_th]:align-top [&_th]:font-semibold [&_th]:text-ink [&_th]:bg-ink/[0.06] [&_th]:border-b [&_th]:border-r [&_th]:border-ink/[0.12]
            [&_td]:px-4 [&_td]:py-3 [&_td]:text-left [&_td]:align-top [&_td]:border-b [&_td]:border-r [&_td]:border-ink/[0.12]
            [&_tr>*:last-child]:border-r-0 [&_tr:last-child_td]:border-b-0
            [&_th_p]:mb-0 [&_td_p]:mb-0"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <AuthorBioBox />

        <div className="mt-14">
          <CoachingCta />
        </div>

        <div className="mt-6">
          <div className="border border-[#2a2a2e] bg-[#1c1c1f] rounded-2xl p-10">
            <div className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-gold mb-3">
              The journal
            </div>
            <h2 className="font-heading font-bold text-[22px] sm:text-[26px] leading-[1.3] mb-3">
              Get new posts before anyone else
            </h2>
            <p className="text-[14px] sm:text-[15px] text-ink/65 leading-relaxed max-w-[520px] mb-7">
              No noise, no automation sequences. Just what I&apos;m writing, thinking about, and building, sent
              when there&apos;s something worth sending.
            </p>
            <NewsletterForm variant="compact" />
            <p className="font-mono text-[11px] text-ink/40 tracking-[0.04em] mt-4">
              An email once in a while. Unsubscribe anytime.
            </p>
          </div>
        </div>

        <div className="border-t border-hairline mt-11 pt-5">
          <Link
            href="/blog"
            className="font-mono text-[11px] tracking-[0.06em] text-ink/40 hover:text-ink/70 transition-colors"
          >
            &larr; Back to blog
          </Link>
        </div>
      </div>
    </main>
  );
}
