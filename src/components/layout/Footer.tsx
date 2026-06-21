import Link from "next/link";
import { Plane, Globe, Mail } from "lucide-react";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-white/60 border-t border-white/30 mt-auto">
      <div className="max-w-container mx-auto px-4 md:px-10 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <span className="text-2xl font-display font-bold text-primary-600">
              flight
            </span>
            <p className="text-sm text-on-surface-variant max-w-xs">
              Elevating travel through atmospheric design and effortless experiences.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6">
            {footerLinks.company.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-on-surface-variant hover:text-primary-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 rounded-full hover:bg-white/40 transition-colors text-on-surface-variant hover:text-primary-600">
              <Globe className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-white/40 transition-colors text-on-surface-variant hover:text-primary-600">
              <Mail className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-white/40 transition-colors text-on-surface-variant hover:text-primary-600">
              <Plane className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/20">
          <p className="text-caption text-on-surface-variant text-center">
            &copy; {new Date().getFullYear()} flight Atmospheric Travel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
