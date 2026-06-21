"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { ProfileSidebar } from "@/components/dashboard";
import { Tabs } from "@/components/ui";
import { UpcomingTripCard } from "@/components/dashboard";
import { PastTripRow } from "@/components/dashboard";
import { Plane, Calendar } from "lucide-react";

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
  {
    destination: "London, UK",
    dates: "March 2024",
    duration: "5 days",
  },
];

export default function TripsPage() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const tabs = [
    { value: "upcoming", label: "Upcoming", count: upcomingTrips.length },
    { value: "past", label: "Past Trips", count: pastTrips.length },
  ];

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
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-headline-lg font-display font-semibold text-on-surface">
                  My Trips
                </h1>
              </div>

              {/* Tabs */}
              <Tabs
                tabs={tabs}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                className="mb-8"
              />

              {/* Content */}
              {activeTab === "upcoming" ? (
                <div className="space-y-6">
                  {upcomingTrips.map((trip) => (
                    <UpcomingTripCard key={trip.flightNumber} {...trip} />
                  ))}
                  {upcomingTrips.length === 0 && (
                    <div className="glass rounded-xl p-12 text-center">
                      <Calendar className="w-12 h-12 text-on-surface-variant mx-auto mb-4" />
                      <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                        No upcoming trips
                      </h3>
                      <p className="text-body-md text-on-surface-variant">
                        Book your next adventure!
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="glass rounded-xl divide-y divide-white/20">
                  {pastTrips.map((trip) => (
                    <PastTripRow key={trip.destination} {...trip} />
                  ))}
                  {pastTrips.length === 0 && (
                    <div className="p-12 text-center">
                      <Plane className="w-12 h-12 text-on-surface-variant mx-auto mb-4" />
                      <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                        No past trips
                      </h3>
                      <p className="text-body-md text-on-surface-variant">
                        Your travel history will appear here.
                      </p>
                    </div>
                  )}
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
