"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { ProfileSidebar } from "@/components/dashboard";
import { Heart, Plane, ArrowRight } from "lucide-react";

// Mock saved flights data
const savedFlights = [
  {
    id: "1",
    origin: "San Francisco",
    destination: "Mexico City",
    originCode: "SFO",
    destCode: "MEX",
    dates: "Nov 14 - Nov 21",
    price: 34200,
    image: "/destinations/mexico.jpg",
    priceDrop: true,
  },
  {
    id: "2",
    origin: "San Francisco",
    destination: "Singapore",
    originCode: "SFO",
    destCode: "SIN",
    dates: "Dec 05 - Dec 18",
    price: 112000,
    image: "/destinations/singapore.jpg",
    priceDrop: false,
  },
  {
    id: "3",
    origin: "New York",
    destination: "Paris",
    originCode: "JFK",
    destCode: "CDG",
    dates: "Jan 10 - Jan 17",
    price: 58000,
    image: "/destinations/paris.jpg",
    priceDrop: false,
  },
];

export default function SavedFlightsPage() {
  return (
    <>
      <Header isLoggedIn />
      <main className="flex-1 py-8 px-4">
        <div className="max-w-container mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-64 flex-shrink-0">
              <ProfileSidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1">
              <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-6">
                Saved Flights
              </h1>

              <div className="space-y-4">
                {savedFlights.map((flight) => (
                  <div
                    key={flight.id}
                    className="glass-raised rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
                  >
                    {/* Thumbnail */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <div className="w-full h-full bg-surface-container" />
                    </div>

                    {/* Info */}
                    <div className="flex-1">
                      <div className="font-display font-semibold text-on-surface">
                        {flight.origin} → {flight.destination}
                      </div>
                      <div className="text-sm text-on-surface-variant">
                        {flight.originCode} → {flight.destCode}
                      </div>
                      <div className="text-caption text-on-surface-variant mt-1">
                        {flight.dates}
                      </div>
                    </div>

                    {/* Price Drop Badge */}
                    {flight.priceDrop && (
                      <span className="chip-primary">PRICE DROP</span>
                    )}

                    {/* Price */}
                    <div className="font-display font-semibold text-lg text-primary-600">
                      ${(flight.price / 100).toLocaleString()}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded-full hover:bg-white/40 transition-colors">
                        <Heart className="w-5 h-5 fill-primary-600 text-primary-600" />
                      </button>
                      <Link
                        href={`/search?origin=${flight.originCode}&destination=${flight.destCode}`}
                        className="btn-primary text-sm py-2 px-4"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {savedFlights.length === 0 && (
                <div className="glass rounded-xl p-12 text-center">
                  <Heart className="w-12 h-12 text-on-surface-variant mx-auto mb-4" />
                  <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                    No saved flights
                  </h3>
                  <p className="text-body-md text-on-surface-variant mb-6">
                    Save flights you&apos;re interested in to book later.
                  </p>
                  <Link href="/" className="btn-primary inline-flex items-center gap-2">
                    <Plane className="w-4 h-4" />
                    Search Flights
                  </Link>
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
