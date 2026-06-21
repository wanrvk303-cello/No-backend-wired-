"use client";

import { X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "info" | "warning";
  onClose?: () => void;
}

const typeStyles = {
  success: "bg-green-50 border-green-200 text-green-800",
  error: "bg-red-50 border-red-200 text-red-800",
  info: "bg-secondary-50 border-secondary-200 text-secondary-800",
  warning: "bg-amber-50 border-amber-200 text-amber-800",
};

const typeIcons = {
  success: Check,
  error: X,
  info: null,
  warning: null,
};

export function Toast({ message, type = "info", onClose }: ToastProps) {
  const Icon = typeIcons[type];

  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg",
        typeStyles[type]
      )}
    >
      {Icon && <Icon className="w-5 h-5 flex-shrink-0" />}
      <span className="flex-1 text-sm font-medium">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="p-1 rounded-full hover:bg-black/5 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
