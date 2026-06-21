"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface TabsProps {
  items: {
    id: string;
    label: string;
    icon?: React.ReactNode;
    content: React.ReactNode;
  }[];
  activeTab?: string;
  onTabChange?: (id: string) => void;
  variant?: "default" | "pills" | "underline";
  className?: string;
}

export function TabsGroup({
  items,
  activeTab,
  onTabChange,
  variant = "default",
  className,
}: TabsProps) {
  const [internalActiveTab, setInternalActiveTab] = useState(items[0]?.id || "");
  const currentTab = activeTab || internalActiveTab;

  const handleTabChange = (id: string) => {
    setInternalActiveTab(id);
    onTabChange?.(id);
  };

  const activeItem = items.find((item) => item.id === currentTab);

  return (
    <div className={className}>
      {/* Tab List */}
      <div
        className={cn(
          "flex",
          variant === "default" && "border-b border-white/20",
          variant === "pills" && "gap-1 p-1 glass rounded-xl",
          variant === "underline" && "gap-4"
        )}
      >
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => handleTabChange(item.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 text-sm font-display font-medium transition-all",
              variant === "default" && [
                "border-b-2 -mb-px",
                currentTab === item.id
                  ? "border-primary-600 text-primary-600"
                  : "border-transparent text-on-surface-variant hover:text-on-surface",
              ],
              variant === "pills" && [
                "rounded-lg",
                currentTab === item.id
                  ? "bg-primary-600 text-white"
                  : "text-on-surface hover:bg-white/40",
              ],
              variant === "underline" && [
                currentTab === item.id
                  ? "text-primary-600 border-b-2 border-primary-600"
                  : "text-on-surface-variant hover:text-on-surface",
              ]
            )}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeItem && <div className="mt-4">{activeItem.content}</div>}
    </div>
  );
}
