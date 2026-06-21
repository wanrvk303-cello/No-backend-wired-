"use client";

import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav className={cn("flex items-center gap-2 text-sm", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <span key={index} className="flex items-center gap-2">
            {index > 0 && <span className="text-on-surface-variant">/</span>}
            {item.href && !isLast ? (
              <a
                href={item.href}
                className="text-primary-600 hover:text-primary-700 transition-colors"
              >
                {item.label}
              </a>
            ) : (
              <span
                className={cn(
                  isLast ? "text-on-surface font-medium" : "text-on-surface-variant"
                )}
              >
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
