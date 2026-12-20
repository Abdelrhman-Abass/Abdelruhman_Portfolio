import { BsMedium } from "react-icons/bs";
import { profile } from "@/lib/data";

export function FollowOnMediumButton() {
  return (
    <a
      href={profile.mediumUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white outline-none transition hover:bg-gray-950 focus-visible:ring-2 focus-visible:ring-gray-500 active:scale-105 dark:bg-white dark:text-gray-900"
    >
      <BsMedium aria-hidden />
      Follow on Medium
    </a>
  );
}

export function MediumFallbackNote() {
  return (
    <p
      role="status"
      className="mx-auto mb-8 max-w-[38rem] rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-center text-sm text-amber-800 dark:text-amber-200"
    >
      Medium is unreachable right now, so these are saved posts. The links
      still open the original articles.
    </p>
  );
}

export function BlogEmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-black/10 p-10 text-center dark:border-white/15">
      <p className="font-medium">No posts to show yet.</p>
      <p className="mt-1 text-sm text-gray-600 dark:text-white/60">
        I&apos;m writing on Medium – follow along there.
      </p>
    </div>
  );
}
