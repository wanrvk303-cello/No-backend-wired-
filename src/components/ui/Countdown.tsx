"use client";

import { cn } from "@/lib/utils";

interface CountdownProps {
  targetDate: string;
  className?: string;
}

export function Countdown({ targetDate, className }: CountdownProps) {
  const target = new Date(targetDate).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) {
    return (
      <div className={cn("text-center", className)}>
        <span className="chip-primary">Departing Today</span>
      </div>
    );
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="text-center">
        <div className="font-display font-bold text-2xl text-primary-600">
          {days}
        </div>
        <div className="text-caption text-on-surface-variant">Days</div>
      </div>
      <div className="text-on-surface-variant">:</div>
      <div className="text-center">
        <div className="font-display font-bold text-2xl text-primary-600">
          {hours.toString().padStart(2, "0")}
        </div>
        <div className="text-caption text-on-surface-variant">Hours</div>
      </div>
      <div className="text-on-surface-variant">:</div>
      <div className="text-center">
        <div className="font-display font-bold text-2xl text-primary-600">
          {minutes.toString().padStart(2, "0")}
        </div>
        <div className="text-caption text-on-surface-variant">Min</div>
      </div>
    </div>
  );
}
