"use client";

import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  steps: { label: string; description?: string }[];
  currentStep: number;
  className?: string;
}

export function StepIndicator({ steps, currentStep, className }: StepIndicatorProps) {
  return (
    <div className={cn("flex items-center justify-between", className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;

        return (
          <div key={step.label} className="flex items-center flex-1 last:flex-none">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-display font-semibold text-sm transition-all",
                  isCompleted
                    ? "bg-primary-600 text-white"
                    : isCurrent
                    ? "bg-primary-600 text-white ring-4 ring-primary-100"
                    : "bg-surface-container-high text-on-surface-variant"
                )}
              >
                {isCompleted ? (
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <div className="mt-2 text-center">
                <div
                  className={cn(
                    "text-sm font-display font-medium",
                    isCurrent ? "text-primary-600" : "text-on-surface-variant"
                  )}
                >
                  {step.label}
                </div>
                {step.description && (
                  <div className="text-caption text-on-surface-variant hidden sm:block">
                    {step.description}
                  </div>
                )}
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className="flex-1 mx-4">
                <div
                  className={cn(
                    "h-1 rounded-full transition-colors",
                    isCompleted ? "bg-primary-600" : "bg-surface-container-high"
                  )}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
