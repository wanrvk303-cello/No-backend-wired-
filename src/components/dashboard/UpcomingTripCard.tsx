import Image from "next/image";
import { Plane } from "lucide-react";
import { formatTime, formatDate } from "@/lib/utils";

interface UpcomingTripCardProps {
  origin: string;
  destination: string;
  destinationCity: string;
  flightNumber: string;
  departureTime: string;
  arrivalTime: string;
  departureDate: string;
  arrivalDate: string;
  stops: number;
  stopCity?: string;
  image: string;
  daysUntil: number;
}

export function UpcomingTripCard({
  origin,
  destination,
  destinationCity,
  flightNumber,
  departureTime,
  arrivalTime,
  departureDate,
  arrivalDate,
  stops,
  stopCity,
  image,
  daysUntil,
}: UpcomingTripCardProps) {
  return (
    <div className="glass-raised rounded-xl overflow-hidden">
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <Image
          src={image}
          alt={destinationCity}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-3 right-3 chip-primary">
          In {daysUntil} Days
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Route Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="font-display font-semibold text-sm text-on-surface">
              {origin} → {destination}
            </div>
            <div className="text-sm text-on-surface-variant">{destinationCity}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-on-surface-variant">Flight No.</div>
            <div className="font-display font-semibold text-sm">{flightNumber}</div>
          </div>
        </div>

        {/* Flight Path */}
        <div className="flex items-center gap-4">
          {/* Departure */}
          <div className="text-center">
            <div className="font-display font-bold text-lg text-on-surface">
              {departureTime}
            </div>
            <div className="text-caption text-on-surface-variant">
              {formatDate(departureDate)}
            </div>
          </div>

          {/* Flight Tracker */}
          <div className="flex-1 flex flex-col items-center gap-1">
            <Plane className="w-4 h-4 text-secondary-500 rotate-90" />
            <div className="flight-tracker w-full">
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
          <div className="text-center">
            <div className="font-display font-bold text-lg text-on-surface">
              {arrivalTime}
            </div>
            <div className="text-caption text-on-surface-variant">
              {formatDate(arrivalDate)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
