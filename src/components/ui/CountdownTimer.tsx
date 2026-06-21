"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface CountdownTimerProps {
  targetDate: string;
  onComplete?: () => void;
  className?: string;
}

export function CountdownTimer({
  targetDate,
  onComplete,
  className,
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(targetDate).getTime() - new Date().getTime();

      if (difference <= 0) {
        onComplete?.();
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  return (
    <div className={cn("flex items-center gap-4", className)}>
      <div className="text-center">
        <div className="font-display font-bold text-3xl text-primary-600">
          {timeLeft.days.toString().padStart(2, "0")}
        </div>
        <div className="text-caption text-on-surface-variant">Days</div>
      </div>
      <div className="text-2xl font-bold text-on-surface-variant">:</div>
      <div className="text-center">
        <div className="font-display font-bold text-3xl text-primary-600">
          {timeLeft.hours.toString().padStart(2, "0")}
        </div>
        <div className="text-caption text-on-surface-variant">Hours</div>
      </div>
      <div className="text-2xl font-bold text-on-surface-variant">:</div>
      <div className="text-center">
        <div className="font-display font-bold text-3xl text-primary-600">
          {timeLeft.minutes.toString().padStart(2, "0")}
        </div>
        <div className="text-caption text-on-surface-variant">Min</div>
      </div>
      <div className="text-2xl font-bold text-on-surface-variant">:</div>
      <div className="text-center">
        <div className="font-display font-bold text-3xl text-primary-600">
          {timeLeft.seconds.toString().padStart(2, "0")}
        </div>
        <div className="text-caption text-on-surface-variant">Sec</div>
      </div>
    </div>
  );
}
