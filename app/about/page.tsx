import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "About | Pieter Borremans",
  description:
    "Pieter Borremans is a writer, content creator, and founder based in Taichung, Taiwan and London, UK. He writes about entrepreneurship, independent business-building, and the unfiltered reality of creating things online.",
};

export default function About() {
  return (
    <main className="min-h-screen">
      <div className="max-w-[750px] mx-auto px-7 pt-9 pb-16">
        <Header active="About" />

        <div className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-ink/40">
          about
        </div>

        <h1 className="font-heading text-[34px] font-normal leading-[1.4] tracking-[-0.005em] mt-4">
          I found my place and purpose
        </h1>

        {/* Photo + intro sentence — two-column hero, rest of the page stays single column */}
        <div className="flex items-center gap-6 mt-8">
          <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 bg-white/10">
            <Image
              src="/images/pieter-borremans-living-in-taiwan.jpeg"
              alt="Pieter Borremans"
              width={192}
              height={192}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <p className="text-[18px] leading-[1.75] text-ink/85">
            I&apos;m Pieter Borremans. Writer, content creator, blogger, and software
            builder. I was born in Jakarta, Indonesia and raised in Brussels, Belgium.
          </p>
        </div>

        <div className="text-[18px] leading-[1.75] text-ink/85 mt-6 space-y-[18px]">
          <p>
            Raised in the center of Brussels, I went on a trip that never ended when I moved
            abroad. An emotional rollercoaster that started 25 years ago. Now I write, make
            audio, and build software, and I plan to share the past, present, and future.
          </p>
        </div>

        {/* Fact cards — same fanned style as the homepage, dropped mid-page to break up the text */}
        <div className="flex gap-3.5 my-8">
          <div className="flex-1 bg-[#1D1E22] border border-white/10 rounded-[10px] p-4 -rotate-2">
            <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-ink/40 mb-2">
              Background
            </div>
            <div className="text-[13px] text-ink leading-relaxed">
              Jakarta &rarr; Brussels &rarr; Taichung
            </div>
          </div>
          <div className="flex-1 bg-[#1D1E22] border border-gold rounded-[10px] p-4 rotate-1">
            <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-gold mb-2">
              Focus
            </div>
            <div className="text-[13px] text-ink leading-relaxed">
              Writing, blogging, TWO Docs, Study Brew, English shows
            </div>
          </div>
          <div className="flex-1 bg-[#1D1E22] border border-white/10 rounded-[10px] p-4 -rotate-1">
            <div className="font-mono text-[10px] tracking-[0.08em] uppercase text-ink/40 mb-2">
              Say hello
            </div>
            <div className="text-[13px] text-ink leading-relaxed">
              <a href="mailto:pieter@point7.be" className="hover:text-ink/70 transition-colors">
                pieter@point7.be
              </a>
            </div>
          </div>
        </div>

        <div className="text-[18px] leading-[1.75] text-ink/85 space-y-[18px]">
          <p>
            This site is where I think out loud, share what I&apos;m learning, and document
            building something after a period that asked a lot of me.
          </p>
          <p>
            For years I worked in the weeds of business and digital strategy. Somewhere along
            the way I realized the work I care about most is the part that reaches people, so
            I build for that.
          </p>
          <p>
            <a href="https://www.two.so" target="_blank" rel="noopener noreferrer" className="text-gold underline decoration-dotted decoration-gold/50 underline-offset-4 hover:decoration-gold transition-colors">
              TWO Docs
            </a>{" "}
            is docs for bloggers and small teams, with a split-view screen built in.{" "}
            <a href="https://studybrew.co" target="_blank" rel="noopener noreferrer" className="text-gold underline decoration-dotted decoration-gold/50 underline-offset-4 hover:decoration-gold transition-colors">
              Study Brew
            </a>{" "}
            is a live note-taking app that helps English learners keep the words and sentences
            they want to remember.
          </p>
          <p>
            Alongside it I make the English shows: Story Valley, Study Brew, Story Brew, and
            Echo Room. See all the shows at{" "}
            <Link href="https://www.pieterborremans.com/creator" className="text-gold underline decoration-dotted decoration-gold/50 underline-offset-4 hover:decoration-gold transition-colors">
              /creator
            </Link>
            .
          </p>
          <p>
            Here you&apos;ll find my blog, where I write about content, creativity, and the
            work of starting over with intention. Alongside that, I run a personal audio
            journal podcast, because some things are easier said than written.
          </p>
          <p>
            You can also find me on{" "}
            <Link
              href="https://www.linkedin.com/in/pieter-borremans/"
              className="text-gold underline decoration-dotted decoration-gold/50 underline-offset-4 hover:decoration-gold transition-colors"
            >
              LinkedIn
            </Link>
            ,{" "}
            <Link
              href="https://www.pinterest.com/borremanspieter/"
              className="text-gold underline decoration-dotted decoration-gold/50 underline-offset-4 hover:decoration-gold transition-colors"
            >
              Pinterest
            </Link>
            , and{" "}
            <Link
              href="https://www.f6s.com/pieterborremans"
              className="text-gold underline decoration-dotted decoration-gold/50 underline-offset-4 hover:decoration-gold transition-colors"
            >
              F6S
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
