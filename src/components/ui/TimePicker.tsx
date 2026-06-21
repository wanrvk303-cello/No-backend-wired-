"use client";

import { cn } from "@/lib/utils";

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
}

export function TimePicker({ value, onChange, label, className }: TimePickerProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider">
          {label}
        </label>
      )}
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="glass-input w-full"
      />
    </div>
  );
}
