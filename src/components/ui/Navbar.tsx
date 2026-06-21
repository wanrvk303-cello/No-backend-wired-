"use client";

import { cn } from "@/lib/utils";

interface NavbarProps {
  children: React.ReactNode;
  className?: string;
}

export function Navbar({ children, className }: NavbarProps) {
  return (
    <nav
      className={cn(
        "flex items-center justify-between h-16 px-4 md:px-10 glass border-b border-white/20",
        className
      )}
    >
      {children}
    </nav>
  );
}

interface NavbarBrandProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
}

export function NavbarBrand({ children, href, className }: NavbarBrandProps) {
  if (href) {
    return (
      <a href={href} className={cn("flex items-center gap-2", className)}>
        {children}
      </a>
    );
  }

  return <div className={cn("flex items-center gap-2", className)}>{children}</div>;
}

interface NavbarContentProps {
  children: React.ReactNode;
  className?: string;
}

export function NavbarContent({ children, className }: NavbarContentProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>{children}</div>
  );
}

interface NavbarItemProps {
  children: React.ReactNode;
  href?: string;
  isActive?: boolean;
  className?: string;
}

export function NavbarItem({ children, href, isActive, className }: NavbarItemProps) {
  if (href) {
    return (
      <a
        href={href}
        className={cn(
          "font-display font-medium text-sm transition-colors",
          isActive ? "text-primary-600" : "text-on-surface hover:text-primary-600",
          className
        )}
      >
        {children}
      </a>
    );
  }

  return (
    <div
      className={cn(
        "font-display font-medium text-sm",
        isActive ? "text-primary-600" : "text-on-surface",
        className
      )}
    >
      {children}
    </div>
  );
}
