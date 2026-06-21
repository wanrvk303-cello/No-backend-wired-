"use client";

import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "primary" | "ghost";
  external?: boolean;
  className?: string;
}

const variantStyles = {
  default: "btn-secondary",
  primary: "btn-primary",
  ghost: "btn-ghost",
};

export function ButtonLink({
  href,
  children,
  variant = "default",
  external = false,
  className,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(variantStyles[variant], "inline-flex items-center justify-center", className)}
    >
      {children}
    </a>
  );
}
