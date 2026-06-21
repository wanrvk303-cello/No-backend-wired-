"use client";

import { cn } from "@/lib/utils";

interface TabsProps {
  tabs: { value: string; label: string; count?: number }[];
  activeTab: string;
  onTabChange: (value: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onTabChange, className }: TabsProps) {
  return (
    <div className={cn("flex gap-1 p-1 glass rounded-xl", className)}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onTabChange(tab.value)}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-display font-medium transition-all",
            activeTab === tab.value
              ? "bg-primary-600 text-white shadow-sm"
              : "text-on-surface hover:bg-white/40"
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={cn(
                "px-2 py-0.5 rounded-full text-xs",
                activeTab === tab.value
                  ? "bg-white/20 text-white"
                  : "bg-surface-container text-on-surface-variant"
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
