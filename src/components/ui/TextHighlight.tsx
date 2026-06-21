"use client";

import { cn } from "@/lib/utils";

interface TextHighlightProps {
  text: string;
  query: string;
  className?: string;
}

export function TextHighlight({ text, query, className }: TextHighlightProps) {
  if (!query) {
    return <span className={className}>{text}</span>;
  }

  const regex = new RegExp(`(${query})`, "gi");
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <mark
            key={index}
            className="bg-primary-100 text-primary-700 rounded px-0.5"
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
}
