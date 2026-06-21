"use client";

import { cn } from "@/lib/utils";
import { Clock, Plane, MapPin } from "lucide-react";

interface FlightPathProps {
  departure: string;
  arrival: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  stopCity?: string;
  className?: string;
}

export function FlightPath({
  departure,
  arrival,
  departureTime,
  arrivalTime,
  duration,
  stops,
  stopCity,
  className,
}: FlightPathProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {/* Departure */}
      <div className="text-center min-w-[60px]">
        <div className="font-display font-bold text-lg text-on-surface">
          {departureTime}
        </div>
        <div className="text-caption text-on-surface-variant">{departure}</div>
      </div>

      {/* Flight Path */}
      <div className="flex-1 flex flex-col items-center gap-1">
        <div className="text-caption text-on-surface-variant">{duration}</div>
        <div className="relative w-full">
          <div className="h-px bg-secondary-200 w-full" />
          <Plane className="w-4 h-4 text-secondary-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 bg-white" />
          {stops > 0 && (
            <div
              className="flight-tracker-dot"
              style={{ left: "50%" }}
            />
          )}
        </div>
        <div className="text-caption text-secondary-600 font-medium">
          {stops === 0 ? "Non-stop" : `${stops} Stop${stops > 1 ? "s" : ""}${stopCity ? ` (${stopCity})` : ""}`}
        </div>
      </div>

      {/* Arrival */}
      <div className="text-center min-w-[60px]">
        <div className="font-display font-bold text-lg text-on-surface">
          {arrivalTime}
        </div>
        <div className="text-caption text-on-surface-variant">{arrival}</div>
      </div>
    </div>
  );
}
