"use client";

import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  className?: string;
}

export function PageHeader({
  title,
  description,
  action,
  breadcrumbs,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      {breadcrumbs && (
        <div className="flex items-center gap-2 text-sm mb-4">
          {breadcrumbs.map((item, index) => (
            <span key={index} className="flex items-center gap-2">
              {index > 0 && <span className="text-on-surface-variant">/</span>}
              {item.href ? (
                <a
                  href={item.href}
                  className="text-primary-600 hover:text-primary-700"
                >
                  {item.label}
                </a>
              ) : (
                <span className="text-on-surface-variant">{item.label}</span>
              )}
            </span>
          ))}
        </div>
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-headline-lg font-display font-semibold text-on-surface">
            {title}
          </h1>
          {description && (
            <p className="text-body-lg text-on-surface-variant mt-2">
              {description}
            </p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>
    </div>
  );
}
