"use client";

import { cn } from "@/lib/utils";

interface ColorPickerProps {
  value: string;
  onChange: (value: string) => void;
  colors?: string[];
  label?: string;
  className?: string;
}

const defaultColors = [
  "#7C3AED",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
  "#6366F1",
];

export function ColorPicker({
  value,
  onChange,
  colors = defaultColors,
  label,
  className,
}: ColorPickerProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => onChange(color)}
            className={cn(
              "w-8 h-8 rounded-full transition-transform hover:scale-110",
              value === color && "ring-2 ring-offset-2 ring-primary-600"
            )}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
}
