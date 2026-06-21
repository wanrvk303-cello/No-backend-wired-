"use client";

import { cn } from "@/lib/utils";

interface FormSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormSection({
  title,
  description,
  children,
  className,
}: FormSectionProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {(title || description) && (
        <div>
          {title && (
            <h3 className="font-display font-semibold text-lg text-on-surface">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-sm text-on-surface-variant mt-1">{description}</p>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
