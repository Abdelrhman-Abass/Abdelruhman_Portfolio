import type { Metadata } from "next";
import Link from "next/link";
import { BsArrowLeft } from "react-icons/bs";
import BlogPostCard from "@/components/blog-post-card";
import {
  BlogEmptyState,
  FollowOnMediumButton,
  MediumFallbackNote,
} from "@/components/blog-status";
import { getMediumPosts } from "@/lib/medium";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from Abdelrahman Abass on React, Next.js, performance, WebRTC and building for the web.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogPage() {
  const { posts, isFallback } = await getMediumPosts();

  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[56rem] px-4 pb-28">
      <header className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500 dark:text-white/50">
          Writing
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-5xl">Blog</h1>
        <p className="mx-auto mt-4 max-w-[38rem] leading-relaxed text-gray-600 dark:text-white/60">
          Notes on React, Next.js, performance, WebRTC and the parts of the web
          that are easy to get wrong. Everything is published on Medium.
        </p>
        <div className="mt-6">
          <FollowOnMediumButton />
        </div>
      </header>

      <div className="mt-10">
        {isFallback && <MediumFallbackNote />}

        <h2 className="sr-only">All posts</h2>

        {posts.length === 0 ? (
          <BlogEmptyState />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogPostCard key={post.url} post={post} />
            ))}
          </div>
        )}
      </div>

      <p className="mt-12 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 outline-none transition hover:text-gray-950 focus-visible:ring-2 focus-visible:ring-gray-500 dark:text-white/60 dark:hover:text-white"
        >
          <BsArrowLeft aria-hidden />
          Back home
        </Link>
      </p>
    </main>
  );
}
