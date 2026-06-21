"use client";

import { Plane, Clock, ArrowRight } from "lucide-react";
import { formatPrice, formatDuration, formatTime, formatDate } from "@/lib/utils";
import type { Flight } from "@/types";

interface FlightCardProps {
  flight: Flight;
  onSelect?: (flight: Flight) => void;
}

export function FlightCard({ flight, onSelect }: FlightCardProps) {
  return (
    <div
      className="glass-raised rounded-xl p-5 cursor-pointer transition-all duration-300 hover:shadow-glass-hover hover:scale-[1.01]"
      onClick={() => onSelect?.(flight)}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Airline & Flight Number */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
            <Plane className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <div className="font-display font-semibold text-sm text-on-surface">
              {flight.airline_name}
            </div>
            <div className="text-caption text-on-surface-variant">
              {flight.flight_number}
            </div>
          </div>
        </div>

        {/* Flight Times */}
        <div className="flex items-center gap-4 md:gap-8">
          {/* Departure */}
          <div className="text-center">
            <div className="font-display font-semibold text-lg text-on-surface">
              {formatTime(flight.departure_time)}
            </div>
            <div className="text-caption text-on-surface-variant">
              {flight.origin_airport}
            </div>
          </div>

          {/* Flight Path */}
          <div className="flex-1 min-w-[120px] flex flex-col items-center gap-1">
            <div className="text-caption text-on-surface-variant">
              {formatDuration(flight.duration_minutes)}
            </div>
            <div className="flight-tracker w-full">
              <div
                className="flight-tracker-dot"
                style={{ left: `${flight.stops > 0 ? 50 : 100}%` }}
              />
            </div>
            <div className="text-caption text-on-surface-variant">
              {flight.stops === 0 ? "Non-stop" : `${flight.stops} Stop`}
            </div>
          </div>

          {/* Arrival */}
          <div className="text-center">
            <div className="font-display font-semibold text-lg text-on-surface">
              {formatTime(flight.arrival_time)}
            </div>
            <div className="text-caption text-on-surface-variant">
              {flight.destination_airport}
            </div>
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center gap-4 md:flex-col md:items-end">
          <div className="text-right">
            <div className="font-display font-bold text-xl text-primary-600">
              {formatPrice(flight.price_cents)}
            </div>
            <div className="text-caption text-on-surface-variant">
              {flight.cabin_class}
            </div>
          </div>
          <button className="btn-primary text-sm py-2 px-4">
            Select
          </button>
        </div>
      </div>
    </div>
  );
}
