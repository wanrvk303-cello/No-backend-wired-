"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { FlightCard, FilterSidebar, SortBar } from "@/components/results";
import type { Flight } from "@/types";

// Mock flight data for demonstration
const mockFlights: Flight[] = [
  {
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
    aircraft_type: "Boeing 777",
    cabin_class: "business",
    price_cents: 146920,
    currency: "USD",
    seats_available: 12,
    baggage_allowance: "2 bags, 32kg each",
    amenities: ["Wi-Fi", "In-flight entertainment", "Lie-flat seats"],
    status: "active",
  },
  {
    id: "2",
    airline_code: "AA",
    airline_name: "American Airlines",
    flight_number: "AA100",
    origin_airport: "LHR",
    destination_airport: "JFK",
    departure_time: "2024-12-12T10:15:00Z",
    arrival_time: "2024-12-12T13:30:00Z",
    duration_minutes: 435,
    stops: 0,
    aircraft_type: "Boeing 787",
    cabin_class: "economy",
    price_cents: 48500,
    currency: "USD",
    seats_available: 45,
    baggage_allowance: "1 bag, 23kg",
    amenities: ["Wi-Fi", "In-flight entertainment"],
    status: "active",
  },
  {
    id: "3",
    airline_code: "DL",
    airline_name: "Delta Air Lines",
    flight_number: "DL1",
    origin_airport: "LHR",
    destination_airport: "JFK",
    departure_time: "2024-12-12T11:00:00Z",
    arrival_time: "2024-12-12T14:15:00Z",
    duration_minutes: 435,
    stops: 0,
    aircraft_type: "Airbus A330",
    cabin_class: "premium_economy",
    price_cents: 72000,
    currency: "USD",
    seats_available: 28,
    baggage_allowance: "2 bags, 23kg each",
    amenities: ["Wi-Fi", "Extra legroom", "Priority boarding"],
    status: "active",
  },
  {
    id: "4",
    airline_code: "UA",
    airline_name: "United Airlines",
    flight_number: "UA901",
    origin_airport: "LHR",
    destination_airport: "JFK",
    departure_time: "2024-12-12T14:30:00Z",
    arrival_time: "2024-12-12T18:00:00Z",
    duration_minutes: 450,
    stops: 1,
    aircraft_type: "Boeing 767",
    cabin_class: "economy",
    price_cents: 38900,
    currency: "USD",
    seats_available: 62,
    baggage_allowance: "1 bag, 23kg",
    amenities: ["In-flight entertainment"],
    status: "active",
  },
];

export default function SearchPage() {
  const [flights] = useState<Flight[]>(mockFlights);
  const [sortBy, setSortBy] = useState("price");
  const [selectedFlight, setSelectedFlight] = useState<Flight | null>(null);

  const sortedFlights = [...flights].sort((a, b) => {
    switch (sortBy) {
      case "price":
        return a.price_cents - b.price_cents;
      case "duration":
        return a.duration_minutes - b.duration_minutes;
      case "departure":
        return new Date(a.departure_time).getTime() - new Date(b.departure_time).getTime();
      case "arrival":
        return new Date(a.arrival_time).getTime() - new Date(b.arrival_time).getTime();
      default:
        return 0;
    }
  });

  return (
    <>
      <Header />
      <main className="flex-1 py-8 px-4">
        <div className="max-w-container mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-2">
              LHR → JFK
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              Wed, Dec 12 · 1 Adult · Business Class
            </p>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            {/* Filter Sidebar */}
            <div className="w-full md:w-64 flex-shrink-0">
              <FilterSidebar />
            </div>

            {/* Results */}
            <div className="flex-1">
              <SortBar
                activeSort={sortBy}
                onSortChange={setSortBy}
                resultCount={sortedFlights.length}
              />

              <div className="space-y-4">
                {sortedFlights.map((flight) => (
                  <FlightCard
                    key={flight.id}
                    flight={flight}
                    onSelect={setSelectedFlight}
                  />
                ))}
              </div>

              {sortedFlights.length === 0 && (
                <div className="glass rounded-xl p-12 text-center">
                  <p className="text-body-lg text-on-surface-variant">
                    No flights found matching your criteria.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
