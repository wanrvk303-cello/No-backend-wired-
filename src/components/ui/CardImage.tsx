"use client";

import { cn } from "@/lib/utils";

interface CardImageProps {
  src: string;
  alt: string;
  overlay?: React.ReactNode;
  className?: string;
}

export function CardImage({ src, alt, overlay, className }: CardImageProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl", className)}>
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      )}
      {overlay && <div className="absolute bottom-0 left-0 right-0 p-4">{overlay}</div>}
    </div>
  );
}
