"use client";

import { Header, Footer } from "@/components/layout";
import { Heart, Plane, MapPin } from "lucide-react";
import Link from "next/link";

const destinations = [
  {
    city: "Paris",
    country: "France",
    description: "The City of Light awaits with timeless romance and art.",
    price: 499,
    image: "/destinations/paris.jpg",
    tags: ["TOP RATED", "NON-STOP"],
  },
  {
    city: "Tokyo",
    country: "Japan",
    description: "A mesmerizing fusion of ancient tradition and neon future.",
    price: 820,
    image: "/destinations/tokyo.jpg",
    tags: ["CULTURAL HUB", "ECO-FRIENDLY"],
  },
  {
    city: "New York",
    country: "USA",
    description: "Iconic skylines and a pulse that never stops beating.",
    price: 350,
    image: "/destinations/newyork.jpg",
    tags: ["FASTEST", "BUSINESS"],
  },
  {
    city: "London",
    country: "UK",
    description: "Historic landmarks meet cutting-edge culture.",
    price: 420,
    image: "/destinations/london.jpg",
    tags: ["POPULAR", "DIRECT"],
  },
  {
    city: "Dubai",
    country: "UAE",
    description: "Luxury and innovation in the heart of the desert.",
    price: 680,
    image: "/destinations/dubai.jpg",
    tags: ["LUXURY", "NON-STOP"],
  },
  {
    city: "Singapore",
    country: "Singapore",
    description: "A garden city with world-class dining and nightlife.",
    price: 750,
    image: "/destinations/singapore.jpg",
    tags: ["FOODIE", "CLEAN"],
  },
];

export default function DestinationsPage() {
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

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <div
                key={dest.city}
                className="glass-raised rounded-xl overflow-hidden group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="w-full h-full bg-surface-container" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 right-3 chip-primary">
                    From ${dest.price}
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

                  <div className="flex flex-wrap gap-2 mb-4">
                    {dest.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/search?destination=${dest.city}`}
                    className="btn-primary w-full text-center"
                  >
                    Search Flights
                  </Link>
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
