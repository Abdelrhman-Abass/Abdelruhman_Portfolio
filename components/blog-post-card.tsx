import Image from "next/image";
import type { MediumPost } from "@/lib/medium";

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export default function BlogPostCard({ post }: { post: MediumPost }) {
  return (
    <a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${post.title} – read on Medium (opens in a new tab)`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-black/5 bg-white/70 text-left shadow-sm outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-gray-500 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-gray-900">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden
            className="h-full w-full bg-gradient-to-br from-indigo-500/40 via-gray-800 to-pink-500/30"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] uppercase tracking-wider text-gray-500 dark:text-white/50">
          <time dateTime={post.publishedAt}>
            {formatDate(post.publishedAt)}
          </time>
          {post.readTimeMinutes ? (
            <>
              <span aria-hidden>·</span>
              <span>{post.readTimeMinutes} min read</span>
            </>
          ) : null}
        </div>

        <h3 className="mt-2 text-lg font-semibold leading-snug">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-700 dark:text-white/70">
          {post.excerpt}
        </p>

        {post.categories.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {post.categories.slice(0, 3).map((category) => (
              <li
                key={category}
                className="rounded-full bg-black/5 px-2 py-0.5 text-[0.65rem] uppercase tracking-wider text-gray-600 dark:bg-white/10 dark:text-white/60"
              >
                {category}
              </li>
            ))}
          </ul>
        )}
      </div>
    </a>
  );
}
