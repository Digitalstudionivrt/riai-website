"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";

export default function PhotoGrid({
  photos,
  cols = 4,
  aspect = "aspect-[3/4]",
  imgFit = "object-cover",
}: {
  photos: string[];
  cols?: 2 | 3 | 4;
  aspect?: string;
  imgFit?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const open = index !== null;

  useEffect(() => setMounted(true), []);

  const gridClass =
    cols === 2
      ? "grid grid-cols-2 gap-4 max-[560px]:grid-cols-1"
      : cols === 3
        ? "grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1"
        : "grid grid-cols-4 gap-4 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1";

  const close = useCallback(() => setIndex(null), []);
  const prev = useCallback(
    () =>
      setIndex((i) =>
        i === null ? i : (i - 1 + photos.length) % photos.length,
      ),
    [photos.length],
  );
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, prev, next]);

  return (
    <>
      <div className={gridClass}>
        {photos.map((src, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            style={{ animationDelay: `${i * 120}ms` }}
            className={`group relative ${aspect} cursor-pointer overflow-hidden rounded-xl bg-[#f0f0f0] opacity-0 animate-heroFadeUp`}
          >
            <Image
              src={src}
              alt={`Photo ${i + 1}`}
              fill
              sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 340px"
              className={`${imgFit} transition-transform duration-500 group-hover:scale-105`}
            />
          </button>
        ))}
      </div>

      {mounted &&
        open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
          >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full text-3xl text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            &times;
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous"
            className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full text-4xl text-white/80 transition-colors hover:bg-white/10 hover:text-white md:left-6"
          >
            &#8249;
          </button>

          <div
            className="relative h-[85vh] w-[90vw] max-w-[1100px]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[index]}
              alt={`Photo ${index + 1}`}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next"
            className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full text-4xl text-white/80 transition-colors hover:bg-white/10 hover:text-white md:right-6"
          >
            &#8250;
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[0.85rem] tracking-[0.1em] text-white/70">
            {index + 1} / {photos.length}
          </div>
        </div>,
          document.body,
        )}
    </>
  );
}
