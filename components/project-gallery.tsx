"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { BsChevronLeft, BsChevronRight, BsX } from "react-icons/bs";
import type { ProjectImage } from "@/lib/project-types";

type ProjectGalleryProps = {
  images: ProjectImage[];
};

export default function ProjectGallery({ images }: ProjectGalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const openAt = useCallback((index: number) => {
    setActiveIndex(index);
    dialogRef.current?.showModal();
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    dialogRef.current?.close();
    document.body.style.overflow = "";
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  }, [images.length]);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (images.length === 0) {
    return null;
  }

  const active = images[activeIndex];

  return (
    <div>
      <ul className="grid list-none grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, index) => (
          <li key={`${image.src}-${index}`}>
            <button
              type="button"
              onClick={() => openAt(index)}
              className="group relative block aspect-video w-full overflow-hidden rounded-lg border border-black/5 bg-gray-900 outline-none transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-gray-500 dark:border-white/10"
              aria-label={`Open larger image: ${image.alt}`}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(max-width: 640px) 50vw, 200px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label="Project image viewer"
        onClose={() => {
          document.body.style.overflow = "";
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            showPrevious();
          }
          if (event.key === "ArrowRight") {
            showNext();
          }
        }}
        className="m-auto w-[min(94vw,70rem)] rounded-2xl bg-white p-3 text-gray-950 backdrop:bg-black/80 dark:bg-gray-900 dark:text-gray-50"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous image"
            className="rounded-full p-2 transition hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-gray-500 dark:hover:bg-white/10"
          >
            <BsChevronLeft aria-hidden />
          </button>
          <span className="text-xs text-gray-500 dark:text-white/60">
            {activeIndex + 1} / {images.length}
          </span>
          <button
            type="button"
            onClick={close}
            aria-label="Close image viewer"
            className="rounded-full p-2 transition hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-gray-500 dark:hover:bg-white/10"
          >
            <BsX aria-hidden className="text-xl" />
          </button>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-gray-900">
          <Image
            src={active.src}
            alt={active.alt}
            fill
            sizes="90vw"
            className="object-contain"
          />
        </div>

        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="px-2 text-xs text-gray-600 dark:text-white/60">
            {active.alt}
          </p>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next image"
            className="rounded-full p-2 transition hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-gray-500 dark:hover:bg-white/10"
          >
            <BsChevronRight aria-hidden />
          </button>
        </div>
      </dialog>
    </div>
  );
}
