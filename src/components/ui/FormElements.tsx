"use client";

import { cn } from "@/lib/utils";

interface FormErrorProps {
  message?: string;
  className?: string;
}

export function FormError({ message, className }: FormErrorProps) {
  if (!message) return null;

  return (
    <p className={cn("text-sm text-red-500 mt-1", className)}>{message}</p>
  );
}

interface FormHelperProps {
  text: string;
  className?: string;
}

export function FormHelper({ text, className }: FormHelperProps) {
  return (
    <p className={cn("text-xs text-on-surface-variant mt-1", className)}>
      {text}
    </p>
  );
}

interface FormLabelProps {
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}

export function FormLabel({ children, required, className }: FormLabelProps) {
  return (
    <label
      className={cn(
        "block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2",
        className
      )}
    >
      {children}
      {required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
}
