"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header, Footer } from "@/components/layout";
import { ProfileSidebar, UpcomingTripCard, SavedFlightRow, PastTripRow } from "@/components/dashboard";

// Mock data
const upcomingTrips = [
  {
    origin: "SFO",
    destination: "HND",
    destinationCity: "Tokyo, Japan",
    flightNumber: "FL-882",
    departureTime: "10:45",
    arrivalTime: "15:20",
    departureDate: "2024-10-12",
    arrivalDate: "2024-10-13",
    stops: 0,
    image: "/destinations/tokyo.jpg",
    daysUntil: 5,
  },
  {
    origin: "SFO",
    destination: "FCO",
    destinationCity: "Rome, Italy",
    flightNumber: "FL-104",
    departureTime: "08:15",
    arrivalTime: "11:30",
    departureDate: "2024-10-29",
    arrivalDate: "2024-10-30",
    stops: 1,
    stopCity: "LHR",
    image: "/destinations/rome.jpg",
    daysUntil: 22,
  },
];

const savedFlights = [
  {
    origin: "San Francisco",
    destination: "Mexico City",
    dates: "Nov 14 - Nov 21",
    price: 34200,
    image: "/destinations/mexico.jpg",
    priceDrop: true,
  },
  {
    origin: "San Francisco",
    destination: "Singapore",
    dates: "Dec 05 - Dec 18",
    price: 112000,
    image: "/destinations/singapore.jpg",
    priceDrop: false,
  },
];

const pastTrips = [
  {
    destination: "Paris, France",
    dates: "July 2024",
    duration: "8 days",
  },
  {
    destination: "New York, USA",
    dates: "May 2024",
    duration: "4 days",
  },
];

export default function DashboardPage() {
  return (
    <>
      <Header isLoggedIn />
      <main className="flex-1 py-8 px-4">
        <div className="max-w-container mx-auto">
          {/* Welcome Header */}
          <div className="mb-8">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-2">
              Welcome back, Alex.
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              You have{" "}
              <span className="font-semibold text-primary-600">
                {upcomingTrips.length} upcoming flights
              </span>{" "}
              this month. Ready for your next adventure?
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-64 flex-shrink-0">
              <ProfileSidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 space-y-10">
              {/* Upcoming Trips */}
              <section>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-display font-semibold text-lg text-on-surface">
                    Upcoming Trips
                  </h2>
                  <Link
                    href="/dashboard/trips"
                    className="flex items-center gap-1 text-primary-600 font-display font-medium text-sm hover:text-primary-700"
                  >
                    View Itinerary Details
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {upcomingTrips.map((trip) => (
                    <UpcomingTripCard key={trip.flightNumber} {...trip} />
                  ))}
                </div>
              </section>

              {/* Saved Flights & Past Trips */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Saved Flights */}
                <section>
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-display font-semibold text-lg text-on-surface">
                      Saved Flights
                    </h2>
                    <Link
                      href="/dashboard/saved"
                      className="text-primary-600 font-display font-medium text-sm hover:text-primary-700"
                    >
                      See All
                    </Link>
                  </div>
                  <div className="glass rounded-xl divide-y divide-white/20">
                    {savedFlights.map((flight) => (
                      <SavedFlightRow key={flight.destination} {...flight} />
                    ))}
                  </div>
                </section>

                {/* Past Trips */}
                <section>
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-display font-semibold text-lg text-on-surface">
                      Past Trips
                    </h2>
                  </div>
                  <div className="glass rounded-xl divide-y divide-white/20">
                    {pastTrips.map((trip) => (
                      <PastTripRow key={trip.destination} {...trip} />
                    ))}
                    <div className="p-4">
                      <Link
                        href="/dashboard/history"
                        className="block w-full text-center btn-secondary text-sm"
                      >
                        View Full History
                      </Link>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
