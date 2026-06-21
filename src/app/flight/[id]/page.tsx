"use client";

import { use } from "react";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { OrderSummary } from "@/components/booking";
import { formatTime, formatDate, formatDuration } from "@/lib/utils";
import { Plane, Clock, Luggage, Wifi, Utensils, Armchair } from "lucide-react";
import type { Flight } from "@/types";

// Mock flight data
const mockFlight: Flight = {
  id: "1",
  airline_code: "BA",
  airline_name: "British Airways",
  flight_number: "BA178",
  origin_airport: "LHR",
  destination_airport: "JFK",
  departure_time: "2024-12-12T09:30:00Z",
  arrival_time: "2024-12-12T12:45:00Z",
  duration_minutes: 435,
  stops: 0,
  aircraft_type: "Boeing 777-300ER",
  cabin_class: "business",
  price_cents: 146920,
  currency: "USD",
  seats_available: 12,
  baggage_allowance: "2 bags, 32kg each",
  amenities: ["Wi-Fi", "In-flight entertainment", "Lie-flat seats", "Premium dining"],
  status: "active",
};

export default function FlightDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const flight = mockFlight;

  return (
    <>
      <Header />
      <main className="flex-1 py-8 px-4">
        <div className="max-w-container mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-2">
              Flight Details
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              {flight.airline_name} · {flight.flight_number}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Content */}
            <div className="flex-1 space-y-6">
              {/* Route Card */}
              <div className="glass-raised rounded-xl p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <Plane className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-on-surface">
                      {flight.airline_name}
                    </div>
                    <div className="text-caption text-on-surface-variant">
                      {flight.flight_number} · {flight.aircraft_type}
                    </div>
                  </div>
                </div>

                {/* Flight Times */}
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="font-display font-bold text-2xl text-on-surface">
                      {formatTime(flight.departure_time)}
                    </div>
                    <div className="font-display font-semibold text-sm text-on-surface">
                      {flight.origin_airport}
                    </div>
                    <div className="text-caption text-on-surface-variant">
                      {formatDate(flight.departure_time)}
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col items-center gap-2">
                    <div className="text-caption text-on-surface-variant">
                      {formatDuration(flight.duration_minutes)}
                    </div>
                    <div className="flight-tracker w-full">
                      {flight.stops > 0 && (
                        <div className="flight-tracker-dot" style={{ left: "50%" }} />
                      )}
                    </div>
                    <div className="text-caption text-on-surface-variant">
                      {flight.stops === 0 ? "Non-stop" : `${flight.stops} stop`}
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="font-display font-bold text-2xl text-on-surface">
                      {formatTime(flight.arrival_time)}
                    </div>
                    <div className="font-display font-semibold text-sm text-on-surface">
                      {flight.destination_airport}
                    </div>
                    <div className="text-caption text-on-surface-variant">
                      {formatDate(flight.arrival_time)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="glass rounded-xl p-6">
                <h2 className="font-display font-semibold text-lg text-on-surface mb-4">
                  In-Flight Amenities
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {flight.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2 text-sm text-on-surface"
                    >
                      {amenity.includes("Wi-Fi") && <Wifi className="w-4 h-4 text-secondary-500" />}
                      {amenity.includes("entertainment") && <Plane className="w-4 h-4 text-primary-600" />}
                      {amenity.includes("seat") && <Armchair className="w-4 h-4 text-primary-600" />}
                      {amenity.includes("dining") && <Utensils className="w-4 h-4 text-primary-600" />}
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>

              {/* Baggage */}
              <div className="glass rounded-xl p-6">
                <h2 className="font-display font-semibold text-lg text-on-surface mb-4">
                  Baggage Allowance
                </h2>
                <div className="flex items-center gap-3">
                  <Luggage className="w-5 h-5 text-primary-600" />
                  <span className="text-body-md text-on-surface">
                    {flight.baggage_allowance}
                  </span>
                </div>
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:w-96 flex-shrink-0">
              <div className="lg:sticky lg:top-24">
                <OrderSummary flight={flight} />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
