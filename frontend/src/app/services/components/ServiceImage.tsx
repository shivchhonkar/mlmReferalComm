"use client";

import { useState } from "react";
import { Package } from "lucide-react";

export default function ServiceImage({ src, alt }: { readonly src?: string; readonly alt: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasImage =
    src && src !== failedSrc && !src.includes("default-service") && !src.includes("no-image");

  if (!hasImage) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-sky-50 to-sky-100 text-sky-700">
        <Package className="h-12 w-12 text-sky-300" aria-hidden="true" />
        <span className="text-xs font-medium">No image</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      // The image may already have failed before React attached onError
      ref={(img) => {
        if (img?.complete && img.naturalWidth === 0 && img.currentSrc) setFailedSrc(src);
      }}
      onError={() => setFailedSrc(src)}
      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
    />
  );
}
