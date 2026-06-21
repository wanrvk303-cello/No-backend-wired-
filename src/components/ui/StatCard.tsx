"use client";

import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({ label, value, change, icon, className }: StatCardProps) {
  return (
    <div className={cn("glass rounded-xl p-5", className)}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-on-surface-variant mb-1">{label}</div>
          <div className="font-display font-bold text-2xl text-on-surface">{value}</div>
        </div>
        {icon && (
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>
      {change !== undefined && (
        <div className="mt-3 pt-3 border-t border-white/20">
          <span
            className={cn(
              "text-sm font-medium",
              change >= 0 ? "text-green-600" : "text-red-600"
            )}
          >
            {change >= 0 ? "+" : ""}{change}%
          </span>
          <span className="text-sm text-on-surface-variant ml-1">vs last month</span>
        </div>
      )}
    </div>
  );
}
