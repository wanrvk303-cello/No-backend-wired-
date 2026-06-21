"use client";

import { cn } from "@/lib/utils";

interface DatePickerRangeProps {
  startDate: string;
  endDate: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  label?: string;
  className?: string;
}

export function DatePickerRange({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  label,
  className,
}: DatePickerRangeProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {label && (
        <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="flex items-center gap-2">
        <input
          type="date"
          value={startDate}
          onChange={(e) => onStartDateChange(e.target.value)}
          className="glass-input flex-1"
        />
        <span className="text-on-surface-variant">to</span>
        <input
          type="date"
          value={endDate}
          onChange={(e) => onEndDateChange(e.target.value)}
          className="glass-input flex-1"
        />
      </div>
    </div>
  );
}
