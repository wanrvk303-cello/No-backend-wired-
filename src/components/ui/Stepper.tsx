"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface Step {
  id: string;
  label: string;
  description?: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function Stepper({
  steps,
  currentStep,
  orientation = "horizontal",
  className,
}: StepperProps) {
  return (
    <div
      className={cn(
        orientation === "vertical" ? "space-y-4" : "flex items-center",
        className
      )}
    >
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;

        return (
          <div
            key={step.id}
            className={cn(
              orientation === "vertical"
                ? "flex items-start gap-4"
                : "flex items-center flex-1 last:flex-none"
            )}
          >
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
                  <Check className="w-5 h-5" />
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
                  <div className="text-caption text-on-surface-variant">
                    {step.description}
                  </div>
                )}
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  orientation === "vertical"
                    ? "w-0.5 h-12 ml-5"
                    : "flex-1 mx-4",
                  isCompleted ? "bg-primary-600" : "bg-surface-container-high"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
