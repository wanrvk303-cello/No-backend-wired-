import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle, Info, AlertTriangle } from "lucide-react";

interface AlertProps {
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const variantConfig = {
  info: {
    icon: Info,
    styles: "bg-secondary-50 border-secondary-200 text-secondary-800",
  },
  success: {
    icon: CheckCircle,
    styles: "bg-green-50 border-green-200 text-green-800",
  },
  warning: {
    icon: AlertTriangle,
    styles: "bg-amber-50 border-amber-200 text-amber-800",
  },
  error: {
    icon: AlertCircle,
    styles: "bg-red-50 border-red-200 text-red-800",
  },
};

export function Alert({ variant = "info", title, children, className }: AlertProps) {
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
      <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        {title && <div className="font-display font-semibold mb-1">{title}</div>}
        <div className="text-sm">{children}</div>
      </div>
    </div>
  );
}
