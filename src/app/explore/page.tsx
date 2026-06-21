"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Tabs } from "@/components/ui";
import { Plane, Clock, MapPin, Users, Star, Calendar } from "lucide-react";

const destinations = [
  {
    id: "1",
    city: "Paris",
    country: "France",
    description: "The City of Light awaits with timeless romance and art.",
    image: "/destinations/paris.jpg",
    tags: ["TOP RATED", "NON-STOP"],
    flights: 120,
    airlines: ["Air France", "Delta", "United"],
    price: 499,
    rating: 4.8,
  },
  {
    id: "2",
    city: "Tokyo",
    country: "Japan",
    description: "A mesmerizing fusion of ancient tradition and neon future.",
    image: "/destinations/tokyo.jpg",
    tags: ["CULTURAL HUB", "ECO-FRIENDLY"],
    flights: 85,
    airlines: ["ANA", "Japan Airlines", "United"],
    price: 820,
    rating: 4.9,
  },
  {
    id: "3",
    city: "New York",
    country: "USA",
    description: "Iconic skylines and a pulse that never stops beating.",
    image: "/destinations/newyork.jpg",
    tags: ["FASTEST", "BUSINESS"],
    flights: 200,
    airlines: ["American", "Delta", "JetBlue"],
    price: 350,
    rating: 4.7,
  },
  {
    id: "4",
    city: "London",
    country: "UK",
    description: "Historic landmarks meet cutting-edge culture.",
    image: "/destinations/london.jpg",
    tags: ["POPULAR", "DIRECT"],
    flights: 150,
    airlines: ["British Airways", "Virgin Atlantic", "American"],
    price: 420,
    rating: 4.8,
  },
  {
    id: "5",
    city: "Dubai",
    country: "UAE",
    description: "Luxury and innovation in the heart of the desert.",
    image: "/destinations/dubai.jpg",
    tags: ["LUXURY", "NON-STOP"],
    flights: 95,
    airlines: ["Emirates", "Etihad", "Qatar Airways"],
    price: 680,
    rating: 4.9,
  },
  {
    id: "6",
    city: "Singapore",
    country: "Singapore",
    description: "A garden city with world-class dining and nightlife.",
    image: "/destinations/singapore.jpg",
    tags: ["FOODIE", "CLEAN"],
    flights: 70,
    airlines: ["Singapore Airlines", "United", "ANA"],
    price: 750,
    rating: 4.8,
  },
];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState("all");

  const tabs = [
    { value: "all", label: "All Destinations" },
    { value: "europe", label: "Europe" },
    { value: "asia", label: "Asia" },
    { value: "americas", label: "Americas" },
  ];

  const filteredDestinations =
    activeTab === "all"
      ? destinations
      : destinations.filter((dest) => {
          const europe = ["Paris", "London"];
          const asia = ["Tokyo", "Singapore", "Dubai"];
          const americas = ["New York"];
          if (activeTab === "europe") return europe.includes(dest.city);
          if (activeTab === "asia") return asia.includes(dest.city);
          if (activeTab === "americas") return americas.includes(dest.city);
          return true;
        });

  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Explore Destinations
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Discover amazing places around the world. From bustling cities to serene beaches,
              find your next adventure.
            </p>
          </div>

          {/* Tabs */}
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            className="mb-8"
          />

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                className="glass-raised rounded-xl overflow-hidden group cursor-pointer hover:shadow-glass-hover transition-all"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="w-full h-full bg-surface-container" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 right-3 chip-primary">
                    From ${dest.price}
                  </div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-medium text-white">{dest.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-display font-semibold text-lg text-on-surface mb-1">
                    {dest.city}, {dest.country}
                  </h3>
                  <p className="text-sm text-on-surface-variant mb-3">
                    {dest.description}
                  </p>

                  {/* Info */}
                  <div className="flex items-center gap-4 text-sm text-on-surface-variant mb-3">
                    <div className="flex items-center gap-1">
                      <Plane className="w-4 h-4" />
                      {dest.flights} flights
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {dest.airlines.length} airlines
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {dest.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`/search?destination=${dest.city}`}
                    className="btn-primary w-full text-center block"
                  >
                    Search Flights
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
