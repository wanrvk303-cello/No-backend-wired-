"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Compass, Tag, Heart, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileSidebarProps {
  userName?: string;
  tier?: string;
  milesToNext?: number;
}

const sidebarLinks = [
  { href: "/dashboard", label: "My Trips", icon: Compass },
  { href: "/dashboard/rewards", label: "Rewards", icon: Tag },
  { href: "/dashboard/saved", label: "Saved Flights", icon: Heart },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function ProfileSidebar({
  userName = "Alex Rivera",
  tier = "Silver Tier Member",
  milesToNext = 4200,
}: ProfileSidebarProps) {
  const pathname = usePathname();

  return (
    <div className="space-y-6">
      {/* Profile Card */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full border-2 border-primary-600 overflow-hidden bg-primary-100 flex items-center justify-center">
            <User className="w-7 h-7 text-primary-600" />
          </div>
          <div>
            <div className="font-display font-semibold text-on-surface">
              {userName}
            </div>
            <div className="text-sm text-on-surface-variant">{tier}</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="glass rounded-xl p-2">
        {sidebarLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                isActive
                  ? "bg-primary-600 text-white"
                  : "text-on-surface hover:bg-white/40"
              )}
            >
              <Icon className="w-5 h-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Milestone Card */}
      <div className="glass rounded-xl p-5">
        <div className="text-sm font-display font-semibold text-primary-600 mb-2">
          Next Milestone
        </div>
        <div className="w-full h-2 bg-primary-100 rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full"
            style={{ width: `${Math.min((milesToNext / 10000) * 100, 100)}%` }}
          />
        </div>
        <div className="text-sm text-on-surface-variant">
          {milesToNext.toLocaleString()} miles to Gold Tier
        </div>
      </div>
    </div>
  );
}
