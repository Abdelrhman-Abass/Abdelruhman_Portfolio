import Link from "next/link";
import SectionHeading from "./section-heading";
import BlogPostCard from "./blog-post-card";
import {
  BlogEmptyState,
  FollowOnMediumButton,
  MediumFallbackNote,
} from "./blog-status";
import type { MediumPost } from "@/lib/medium";

type BlogSectionProps = {
  posts: MediumPost[];
  isFallback: boolean;
};

export default function BlogSection({ posts, isFallback }: BlogSectionProps) {
  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="mb-28 max-w-[56rem] scroll-mt-28 sm:mb-40"
    >
      <SectionHeading id="blog-heading">Blog</SectionHeading>

      <p className="-mt-4 mb-8 text-center text-gray-600 dark:text-white/60">
        Notes on React, Next.js, performance, WebRTC and the parts of the web
        that are easy to get wrong. Published on Medium.
      </p>

      {isFallback && <MediumFallbackNote />}

      {posts.length === 0 ? (
        <BlogEmptyState />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogPostCard key={post.url} post={post} />
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <FollowOnMediumButton />
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-5 py-2.5 text-sm font-medium outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-gray-500 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
        >
          View all posts
        </Link>
      </div>
    </section>
  );
}
