import { Plane, Check } from "lucide-react";
import { formatPrice, formatTime, formatDate } from "@/lib/utils";
import type { Flight } from "@/types";

interface OrderSummaryProps {
  flight: Flight;
  className?: string;
}

export function OrderSummary({ flight, className }: OrderSummaryProps) {
  const basePrice = flight.price_cents;
  const taxes = Math.round(basePrice * 0.15);
  const fuelSurcharge = Math.round(basePrice * 0.03);
  const total = basePrice + taxes + fuelSurcharge;

  return (
    <div className={className}>
      {/* Flight Details Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-t-xl p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-display font-semibold uppercase tracking-wider opacity-80 mb-1">
              Flight Details
            </div>
            <div className="font-display font-bold text-lg">
              {flight.origin_airport} → {flight.destination_airport}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs font-display font-semibold uppercase tracking-wider opacity-80 mb-1">
              Class
            </div>
            <div className="font-display font-semibold capitalize">
              {flight.cabin_class.replace("_", " ")}
            </div>
          </div>
        </div>
      </div>

      {/* Flight Info */}
      <div className="glass rounded-b-xl p-5">
        {/* Route Timeline */}
        <div className="space-y-4 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-1 h-full bg-secondary-500 rounded-full min-h-[40px]" />
            <div>
              <div className="font-display font-semibold text-sm text-on-surface">
                {flight.origin_airport === "LHR" ? "London" : flight.origin_airport}
                {" "}({flight.origin_airport})
              </div>
              <div className="text-caption text-on-surface-variant">
                {formatDate(flight.departure_time)} · {formatTime(flight.departure_time)}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-1 h-full bg-primary-600 rounded-full min-h-[40px]" />
            <div>
              <div className="font-display font-semibold text-sm text-on-surface">
                {flight.destination_airport === "JFK" ? "New York" : flight.destination_airport}
                {" "}({flight.destination_airport})
              </div>
              <div className="text-caption text-on-surface-variant">
                {formatDate(flight.arrival_time)} · {formatTime(flight.arrival_time)}
              </div>
            </div>
          </div>
        </div>

        {/* Fare Breakdown */}
        <div className="space-y-3 pt-4 border-t border-white/20">
          <div className="flex justify-between text-sm">
            <span className="text-on-surface-variant">Base Fare</span>
            <span className="font-medium text-on-surface">{formatPrice(basePrice)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-on-surface-variant">Taxes & Fees</span>
            <span className="font-medium text-on-surface">{formatPrice(taxes)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-on-surface-variant">Fuel Surcharge</span>
            <span className="font-medium text-on-surface">{formatPrice(fuelSurcharge)}</span>
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-center pt-4 mt-4 border-t border-white/20">
          <span className="font-display font-semibold text-on-surface">Total</span>
          <span className="font-display font-bold text-2xl text-primary-600">
            {formatPrice(total)}
          </span>
        </div>

        {/* CTA */}
        <button className="btn-primary w-full mt-6 flex items-center justify-center gap-2">
          Confirm Booking
          <Plane className="w-4 h-4" />
        </button>

        {/* Terms */}
        <p className="text-caption text-on-surface-variant text-center mt-4">
          By clicking confirm, you agree to our{" "}
          <a href="/terms" className="text-primary-600 hover:underline">
            Terms
          </a>{" "}
          and{" "}
          <a href="/fare-rules" className="text-primary-600 hover:underline">
            Fare Rules
          </a>
          .
        </p>
      </div>
    </div>
  );
}
