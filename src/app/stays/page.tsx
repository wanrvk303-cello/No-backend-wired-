"use client";

import { useState } from "react";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { MapPin, Calendar, Users, Star, Wifi, Car, Coffee, Dumbbell, Building2, Search } from "lucide-react";

const stays = [
  {
    id: "1",
    name: "The Grand Azure",
    location: "Paris, France",
    price: 289,
    rating: 4.9,
    reviews: 2847,
    image: "/stays/grand-azure.jpg",
    amenities: ["Wi-Fi", "Pool", "Spa", "Gym"],
    type: "Hotel",
    featured: true,
  },
  {
    id: "2",
    name: "Sakura Garden Inn",
    location: "Tokyo, Japan",
    price: 195,
    rating: 4.8,
    reviews: 1923,
    image: "/stays/sakura-garden.jpg",
    amenities: ["Wi-Fi", "Restaurant", "Garden", "Onsen"],
    type: "Ryokan",
    featured: true,
  },
  {
    id: "3",
    name: "Manhattan Skyline Suites",
    location: "New York, USA",
    price: 345,
    rating: 4.7,
    reviews: 3156,
    image: "/stays/manhattan-skyline.jpg",
    amenities: ["Wi-Fi", "Gym", "Concierge", "Rooftop"],
    type: "Hotel",
    featured: false,
  },
  {
    id: "4",
    name: "Santorini Cliff Resort",
    location: "Santorini, Greece",
    price: 425,
    rating: 4.9,
    reviews: 1245,
    image: "/stays/santorini-cliff.jpg",
    amenities: ["Wi-Fi", "Pool", "Restaurant", "Sea View"],
    type: "Resort",
    featured: true,
  },
  {
    id: "5",
    name: "Dubai Marina Residence",
    location: "Dubai, UAE",
    price: 310,
    rating: 4.6,
    reviews: 2089,
    image: "/stays/dubai-marina.jpg",
    amenities: ["Wi-Fi", "Pool", "Gym", "Beach Access"],
    type: "Hotel",
    featured: false,
  },
  {
    id: "6",
    name: "Bali Tropical Villa",
    location: "Bali, Indonesia",
    price: 175,
    rating: 4.8,
    reviews: 1678,
    image: "/stays/bali-tropical.jpg",
    amenities: ["Wi-Fi", "Private Pool", "Garden", "Yoga"],
    type: "Villa",
    featured: false,
  },
];

const amenityIcons: Record<string, React.ReactNode> = {
  "Wi-Fi": <Wifi className="w-3.5 h-3.5" />,
  Pool: <Car className="w-3.5 h-3.5" />,
  Gym: <Dumbbell className="w-3.5 h-3.5" />,
  Restaurant: <Coffee className="w-3.5 h-3.5" />,
};

export default function StaysPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const types = ["all", "Hotel", "Resort", "Villa", "Ryokan"];

  const filteredStays = stays.filter((stay) => {
    const matchesSearch =
      stay.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stay.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "all" || stay.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50" />
          <div className="relative max-w-4xl mx-auto text-center">
            <h1 className="text-headline-xl font-display font-bold text-on-surface mb-4">
              Find your perfect stay
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-8">
              From boutique hotels to luxury resorts, discover accommodations that make your journey unforgettable.
            </p>

            {/* Search Bar */}
            <div className="glass-raised rounded-2xl p-4 max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Where are you going?"
                    className="glass-input w-full pl-10"
                  />
                </div>
                <button className="btn-primary flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Search Stays
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 px-4">
          <div className="max-w-container mx-auto">
            <div className="flex flex-wrap gap-2 mb-8">
              {types.map((type) => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedType === type
                      ? "bg-primary-600 text-white"
                      : "glass hover:bg-white/60 text-on-surface"
                  }`}
                >
                  {type === "all" ? "All Types" : type}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredStays.map((stay) => (
                <div
                  key={stay.id}
                  className="glass-raised rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-glass-hover hover:scale-[1.01]"
                >
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-primary-100 to-secondary-100">
                    {stay.featured && (
                      <span className="absolute top-3 left-3 chip-primary text-xs">
                        Featured
                      </span>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Building2 className="w-12 h-12 text-primary-300" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-display font-semibold text-on-surface">
                          {stay.name}
                        </h3>
                        <p className="text-sm text-on-surface-variant flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {stay.location}
                        </p>
                      </div>
                      <span className="chip text-xs">{stay.type}</span>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-3">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium text-sm">{stay.rating}</span>
                      <span className="text-caption text-on-surface-variant">
                        ({stay.reviews.toLocaleString()} reviews)
                      </span>
                    </div>

                    {/* Amenities */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {stay.amenities.slice(0, 3).map((amenity) => (
                        <span
                          key={amenity}
                          className="flex items-center gap-1 text-xs text-on-surface-variant bg-surface-container rounded-full px-2 py-1"
                        >
                          {amenityIcons[amenity]}
                          {amenity}
                        </span>
                      ))}
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20">
                      <div>
                        <span className="font-display font-bold text-xl text-primary-600">
                          ${stay.price}
                        </span>
                        <span className="text-caption text-on-surface-variant">
                          {" "}
                          / night
                        </span>
                      </div>
                      <button className="btn-primary text-sm py-2 px-4">
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredStays.length === 0 && (
              <div className="glass rounded-xl p-12 text-center">
                <p className="text-body-lg text-on-surface-variant">
                  No stays found matching your criteria.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4">
          <div className="max-w-container mx-auto">
            <div className="glass rounded-2xl p-12 text-center">
              <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
                List your property
              </h2>
              <p className="text-body-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
                Join thousands of hosts and reach millions of travelers looking for unique stays.
              </p>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Get Started
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
