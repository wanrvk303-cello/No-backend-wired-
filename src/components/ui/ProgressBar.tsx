"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  steps: string[];
  currentStep: number;
  className?: string;
}

export function ProgressBar({ steps, currentStep, className }: ProgressBarProps) {
  const progress = ((currentStep) / (steps.length - 1)) * 100;

  return (
    <div className={cn("w-full", className)}>
      <div className="relative">
        {/* Progress Bar */}
        <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step Markers */}
        <div className="absolute top-0 left-0 right-0 h-2 flex items-center">
          {steps.map((_, index) => {
            const position = (index / (steps.length - 1)) * 100;
            const isCompleted = index <= currentStep;

            return (
              <div
                key={index}
                className={cn(
                  "absolute w-4 h-4 rounded-full border-2 border-white transform -translate-x-1/2 transition-colors",
                  isCompleted ? "bg-primary-600" : "bg-surface-container-high"
                )}
                style={{ left: `${position}%` }}
              />
            );
          })}
        </div>
      </div>

      {/* Labels */}
      <div className="flex justify-between mt-4">
        {steps.map((step, index) => (
          <div
            key={index}
            className={cn(
              "text-xs font-display font-medium",
              index <= currentStep ? "text-primary-600" : "text-on-surface-variant"
            )}
          >
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}
