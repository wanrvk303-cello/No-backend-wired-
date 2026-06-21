"use client";

import { cn } from "@/lib/utils";

interface LinkProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}

export function Link({ href, children, external = false, className }: LinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(
        "text-primary-600 hover:text-primary-700 transition-colors underline-offset-4 hover:underline",
        className
      )}
    >
      {children}
    </a>
  );
}
