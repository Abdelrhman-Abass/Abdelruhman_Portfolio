import React from "react";
import { FaPaperPlane } from "react-icons/fa";

type SubmitBtnProps = {
  isSubmitting: boolean;
};

export default function SubmitBtn({ isSubmitting }: SubmitBtnProps) {
  return (
    <button
      type="submit"
      className="group flex h-[3rem] w-[8rem] items-center justify-center gap-2 self-center rounded-full bg-gray-900 text-white outline-none transition-all hover:scale-110 hover:bg-gray-950 focus-visible:scale-110 focus-visible:ring-2 focus-visible:ring-gray-400 active:scale-105 disabled:scale-100 disabled:bg-opacity-65 dark:bg-white dark:bg-opacity-10 sm:self-auto"
      disabled={isSubmitting}
      aria-busy={isSubmitting}
    >
      {isSubmitting ? (
        <>
          <div
            aria-hidden
            className="h-5 w-5 animate-spin rounded-full border-b-2 border-white"
          />
          <span className="sr-only">Sending…</span>
        </>
      ) : (
        <>
          Submit{" "}
          <FaPaperPlane className="text-xs opacity-70 transition-all group-hover:-translate-y-1 group-hover:translate-x-1" />
        </>
      )}
    </button>
  );
}
