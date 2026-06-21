"use client";

import { cn } from "@/lib/utils";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";

interface NotificationProps {
  variant?: "success" | "error" | "info" | "warning";
  title: string;
  message?: string;
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const variantConfig = {
  success: {
    icon: CheckCircle,
    styles: "bg-green-50 border-green-200",
    iconStyle: "text-green-500",
  },
  error: {
    icon: AlertCircle,
    styles: "bg-red-50 border-red-200",
    iconStyle: "text-red-500",
  },
  info: {
    icon: Info,
    styles: "bg-secondary-50 border-secondary-200",
    iconStyle: "text-secondary-500",
  },
  warning: {
    icon: AlertTriangle,
    styles: "bg-amber-50 border-amber-200",
    iconStyle: "text-amber-500",
  },
};

export function Notification({
  variant = "info",
  title,
  message,
  onClose,
  action,
  className,
}: NotificationProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-xl border",
        config.styles,
        className
      )}
    >
      <Icon className={cn("w-5 h-5 flex-shrink-0 mt-0.5", config.iconStyle)} />
      <div className="flex-1">
        <div className="font-display font-semibold text-sm">{title}</div>
        {message && (
          <div className="text-sm text-on-surface-variant mt-0.5">{message}</div>
        )}
        {action && (
          <button
            onClick={action.onClick}
            className="text-sm font-medium text-primary-600 hover:text-primary-700 mt-2"
          >
            {action.label}
          </button>
        )}
      </div>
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
