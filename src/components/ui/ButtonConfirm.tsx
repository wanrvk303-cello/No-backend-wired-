"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ButtonConfirmProps {
  onConfirm: () => void;
  children: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  variant?: "default" | "danger";
  className?: string;
}

export function ButtonConfirm({
  onConfirm,
  children,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "default",
  className,
}: ButtonConfirmProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  if (showConfirm) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <button
          onClick={() => {
            onConfirm();
            setShowConfirm(false);
          }}
          className={cn(
            "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
            variant === "danger"
              ? "bg-red-600 text-white hover:bg-red-700"
              : "bg-primary-600 text-white hover:bg-primary-700"
          )}
        >
          {confirmText}
        </button>
        <button
          onClick={() => setShowConfirm(false)}
          className="px-3 py-1.5 rounded-lg text-sm font-medium glass text-on-surface hover:bg-white/40 transition-colors"
        >
          {cancelText}
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setShowConfirm(true)}
      className={className}
    >
      {children}
    </button>
  );
}
