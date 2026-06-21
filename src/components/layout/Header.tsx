"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plane, Menu, X, Bell, User } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Flights" },
  { href: "/stays", label: "Stays" },
  { href: "/cars", label: "Car Rentals" },
];

interface HeaderProps {
  isLoggedIn?: boolean;
  userName?: string;
  avatarUrl?: string;
}

export function Header({ isLoggedIn = false, userName, avatarUrl }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass border-b border-white/20">
      <div className="max-w-container mx-auto px-4 md:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-display font-bold text-primary-600">
              flight
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "font-display font-medium text-sm transition-colors relative py-1",
                  pathname === link.href
                    ? "text-primary-600"
                    : "text-on-surface hover:text-primary-600"
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <button className="p-2 rounded-full hover:bg-white/40 transition-colors">
                  <Bell className="w-5 h-5 text-on-surface-variant" />
                </button>
                <Link href="/dashboard" className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-full border-2 border-primary-600 overflow-hidden bg-primary-100 flex items-center justify-center">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt={userName || "User"} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-5 h-5 text-primary-600" />
                    )}
                  </div>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="font-display font-medium text-sm text-on-surface hover:text-primary-600 transition-colors"
                >
                  Sign In
                </Link>
                <Link href="/register" className="btn-primary text-sm">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/40 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-on-surface" />
            ) : (
              <Menu className="w-6 h-6 text-on-surface" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass border-t border-white/20">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "block font-display font-medium text-sm py-2 px-3 rounded-lg transition-colors",
                  pathname === link.href
                    ? "text-primary-600 bg-primary-50"
                    : "text-on-surface hover:bg-white/40"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-white/20 space-y-3">
              {isLoggedIn ? (
                <Link
                  href="/dashboard"
                  className="block font-display font-medium text-sm py-2 px-3 rounded-lg text-on-surface hover:bg-white/40"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="block font-display font-medium text-sm py-2 px-3 rounded-lg text-on-surface hover:bg-white/40"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/register"
                    className="block btn-primary text-sm text-center"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
