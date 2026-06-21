"use client";

import { cn } from "@/lib/utils";

interface RadioGroupProps {
  options: { value: string; label: string; description?: string }[];
  value: string;
  onChange: (value: string) => void;
  name: string;
  className?: string;
}

export function RadioGroup({
  options,
  value,
  onChange,
  name,
  className,
}: RadioGroupProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {options.map((option) => (
        <label
          key={option.value}
          className={cn(
            "flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-all",
            value === option.value
              ? "glass-raised ring-2 ring-primary-600"
              : "glass hover:bg-white/40"
          )}
        >
          <div className="mt-0.5">
            <div
              className={cn(
                "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                value === option.value
                  ? "border-primary-600"
                  : "border-outline-variant"
              )}
            >
              {value === option.value && (
                <div className="w-2.5 h-2.5 rounded-full bg-primary-600" />
              )}
            </div>
          </div>
          <div>
            <div className="font-display font-semibold text-sm text-on-surface">
              {option.label}
            </div>
            {option.description && (
              <div className="text-caption text-on-surface-variant mt-0.5">
                {option.description}
              </div>
            )}
          </div>
        </label>
      ))}
    </div>
  );
}
