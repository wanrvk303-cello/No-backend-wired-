"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Plane, Clock, MapPin, Users, Star } from "lucide-react";

const popularRoutes = [
  {
    from: "New York (JFK)",
    to: "London (LHR)",
    price: 450,
    duration: "7h 15m",
    airlines: ["British Airways", "Virgin Atlantic"],
    frequency: "50+ daily flights",
  },
  {
    from: "Los Angeles (LAX)",
    to: "Tokyo (NRT)",
    price: 850,
    duration: "11h 30m",
    airlines: ["ANA", "Japan Airlines"],
    frequency: "10+ daily flights",
  },
  {
    from: "San Francisco (SFO)",
    to: "Singapore (SIN)",
    price: 920,
    duration: "17h 45m",
    airlines: ["Singapore Airlines", "United"],
    frequency: "5+ daily flights",
  },
  {
    from: "Chicago (ORD)",
    to: "Paris (CDG)",
    price: 580,
    duration: "8h 20m",
    airlines: ["Air France", "American Airlines"],
    frequency: "8+ daily flights",
  },
  {
    from: "Miami (MIA)",
    to: "Barcelona (BCN)",
    price: 520,
    duration: "9h 10m",
    airlines: ["Iberia", "American Airlines"],
    frequency: "6+ daily flights",
  },
  {
    from: "New York (JFK)",
    to: "Dubai (DXB)",
    price: 780,
    duration: "12h 45m",
    airlines: ["Emirates", "Etihad"],
    frequency: "8+ daily flights",
  },
];

export default function PopularRoutesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Popular Routes
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Discover the most popular flight routes traveled by millions of passengers each year.
            </p>
          </div>

          {/* Routes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {popularRoutes.map((route, index) => (
              <div
                key={index}
                className="glass-raised rounded-xl p-6 hover:shadow-glass-hover transition-all"
              >
                {/* Route */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <Plane className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-on-surface">
                      {route.from}
                    </div>
                    <div className="text-caption text-on-surface-variant">
                      {route.to}
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <Clock className="w-4 h-4" />
                    {route.duration}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                    <Users className="w-4 h-4" />
                    {route.frequency}
                  </div>
                </div>

                {/* Airlines */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {route.airlines.map((airline) => (
                    <span
                      key={airline}
                      className="text-xs px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant"
                    >
                      {airline}
                    </span>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-caption text-on-surface-variant">From</span>
                    <div className="font-display font-bold text-xl text-primary-600">
                      ${route.price}
                    </div>
                  </div>
                  <a
                    href={`/search?from=${route.from.split("(")[1]?.replace(")", "")}&to=${route.to.split("(")[1]?.replace(")", "")}`}
                    className="btn-primary text-sm"
                  >
                    Search
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="glass rounded-2xl p-12 text-center">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Can&apos;t find your route?
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8">
              Search any destination and we&apos;ll find the best flights for you.
            </p>
            <Link href="/" className="btn-primary inline-flex items-center gap-2">
              <Plane className="w-4 h-4" />
              Search All Flights
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
