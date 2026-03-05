"use client";

import Image from "next/image";
import { useState } from "react";

type CatImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  className?: string;
  priority?: boolean;
  /** Optional: aspect box when using fill (e.g. aspect-[4/5]) on parent */
};

export function CatImage({
  src,
  alt,
  fill = true,
  sizes,
  className = "",
  priority = false,
}: CatImageProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`absolute inset-0 flex items-center justify-center bg-zinc-100 ${className}`}
        aria-hidden
      >
        <span className="text-xs text-zinc-400">Photo unavailable</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      priority={priority}
      onError={() => setError(true)}
      className={`object-cover ${className}`}
    />
  );
}
