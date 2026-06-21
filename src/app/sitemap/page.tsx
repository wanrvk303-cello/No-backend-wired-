"use client";

import { Header, Footer } from "@/components/layout";
import { Shield, Lock, Eye, Server, Globe, Award, Users, Plane } from "lucide-react";

export default function SitemapPage() {
  const links = {
    product: [
      { label: "Search Flights", href: "/" },
      { label: "Destinations", href: "/destinations" },
      { label: "Popular Routes", href: "/routes" },
      { label: "Flight Deals", href: "/deals" },
      { label: "Explore", href: "/explore" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Company", href: "/company" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Sustainability", href: "/sustainability" },
    ],
    support: [
      { label: "Help Center", href: "/help" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
      { label: "Features", href: "/features" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Security", href: "/security" },
    ],
    account: [
      { label: "Sign In", href: "/login" },
      { label: "Register", href: "/register" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "My Trips", href: "/dashboard/trips" },
      { label: "Saved Flights", href: "/dashboard/saved" },
      { label: "Rewards", href: "/dashboard/rewards" },
      { label: "Settings", href: "/dashboard/settings" },
    ],
  };

  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Sitemap
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Navigate through all pages and features of SkyBook.
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(links).map(([category, items]) => (
              <div key={category}>
                <h2 className="font-display font-semibold text-lg text-on-surface mb-4 capitalize">
                  {category}
                </h2>
                <ul className="space-y-2">
                  {items.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-body-md text-primary-600 hover:text-primary-700 transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
