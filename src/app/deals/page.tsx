"use client";

import { useState } from "react";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Plane, Clock, MapPin, Users, Star, Calendar, ArrowRight } from "lucide-react";

const deals = [
  {
    id: "1",
    from: "New York",
    to: "London",
    price: 399,
    originalPrice: 650,
    departureDate: "Dec 15",
    returnDate: "Dec 22",
    airline: "British Airways",
    expires: "2 days left",
  },
  {
    id: "2",
    from: "Los Angeles",
    to: "Tokyo",
    price: 699,
    originalPrice: 1200,
    departureDate: "Jan 10",
    returnDate: "Jan 20",
    airline: "ANA",
    expires: "5 days left",
  },
  {
    id: "3",
    from: "San Francisco",
    to: "Singapore",
    price: 749,
    originalPrice: 1100,
    departureDate: "Feb 1",
    returnDate: "Feb 10",
    airline: "Singapore Airlines",
    expires: "1 week left",
  },
  {
    id: "4",
    from: "Chicago",
    to: "Paris",
    price: 449,
    originalPrice: 750,
    departureDate: "Dec 20",
    returnDate: "Dec 27",
    airline: "Air France",
    expires: "3 days left",
  },
];

export default function DealsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Flight Deals
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Grab these limited-time offers on popular routes. Save big on your next adventure.
            </p>
          </div>

          {/* Deals Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {deals.map((deal) => (
              <div
                key={deal.id}
                className="glass-raised rounded-xl p-6 hover:shadow-glass-hover transition-all"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                      <Plane className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-on-surface">
                        {deal.from} → {deal.to}
                      </div>
                      <div className="text-caption text-on-surface-variant">
                        {deal.airline}
                      </div>
                    </div>
                  </div>
                  <span className="chip-primary">{deal.expires}</span>
                </div>

                {/* Dates */}
                <div className="flex items-center gap-4 text-sm text-on-surface-variant mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {deal.departureDate} - {deal.returnDate}
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-caption text-on-surface-variant line-through">
                      ${deal.originalPrice}
                    </span>
                    <div className="font-display font-bold text-2xl text-primary-600">
                      ${deal.price}
                    </div>
                    <span className="text-caption text-on-surface-variant">round trip</span>
                  </div>
                  <a
                    href={`/search?from=${deal.from}&to=${deal.to}`}
                    className="btn-primary flex items-center gap-2"
                  >
                    Book Now
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="glass rounded-2xl p-12 text-center">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Want more deals?
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8">
              Subscribe to our newsletter and never miss a deal.
            </p>
            <Link href="/" className="btn-primary inline-flex items-center gap-2">
              <Plane className="w-4 h-4" />
              Search Flights
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
