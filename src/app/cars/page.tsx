"use client";

import { useState } from "react";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { MapPin, Calendar, Users, Car, Fuel, Settings, Shield, Search } from "lucide-react";

const cars = [
  {
    id: "1",
    name: "Tesla Model 3",
    type: "Electric",
    seats: 5,
    transmission: "Automatic",
    fuel: "Electric",
    price: 89,
    image: "/cars/tesla-model3.jpg",
    features: ["GPS", "Bluetooth", "Autopilot"],
    provider: "Hertz",
    location: "Paris, France",
  },
  {
    id: "2",
    name: "BMW 5 Series",
    type: "Luxury",
    seats: 5,
    transmission: "Automatic",
    fuel: "Petrol",
    price: 125,
    image: "/cars/bmw-5series.jpg",
    features: ["GPS", "Leather Seats", "Sunroof"],
    provider: "Avis",
    location: "London, UK",
  },
  {
    id: "3",
    name: "Toyota RAV4",
    type: "SUV",
    seats: 5,
    transmission: "Automatic",
    fuel: "Hybrid",
    price: 65,
    image: "/cars/toyota-rav4.jpg",
    features: ["GPS", "Bluetooth", "AWD"],
    provider: "Enterprise",
    location: "New York, USA",
  },
  {
    id: "4",
    name: "Mercedes C-Class",
    type: "Luxury",
    seats: 5,
    transmission: "Automatic",
    fuel: "Diesel",
    price: 110,
    image: "/cars/mercedes-cclass.jpg",
    features: ["GPS", "Leather Seats", "Premium Audio"],
    provider: "Sixt",
    location: "Dubai, UAE",
  },
  {
    id: "5",
    name: "Volkswagen Golf",
    type: "Compact",
    seats: 5,
    transmission: "Manual",
    fuel: "Petrol",
    price: 45,
    image: "/cars/vw-golf.jpg",
    features: ["GPS", "Bluetooth", "USB"],
    provider: "Europcar",
    location: "Berlin, Germany",
  },
  {
    id: "6",
    name: "Ford Mustang",
    type: "Sports",
    seats: 4,
    transmission: "Automatic",
    fuel: "Petrol",
    price: 145,
    image: "/cars/ford-mustang.jpg",
    features: ["GPS", "Premium Audio", "Convertible"],
    provider: "Hertz",
    location: "Los Angeles, USA",
  },
];

const carTypes = ["all", "Electric", "Luxury", "SUV", "Compact", "Sports"];

export default function CarsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "all" || car.type === selectedType;
    return matchesSearch && matchesType;
  });

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary-50 via-white to-primary-50" />
          <div className="relative max-w-4xl mx-auto text-center">
            <h1 className="text-headline-xl font-display font-bold text-on-surface mb-4">
              Rent a car anywhere
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-8">
              From compact city cars to luxury SUVs, find the perfect ride for your journey.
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
                    placeholder="Pick-up location"
                    className="glass-input w-full pl-10"
                  />
                </div>
                <button className="btn-primary flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Search Cars
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 px-4">
          <div className="max-w-container mx-auto">
            <div className="flex flex-wrap gap-2 mb-8">
              {carTypes.map((type) => (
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
              {filteredCars.map((car) => (
                <div
                  key={car.id}
                  className="glass-raised rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-glass-hover hover:scale-[1.01]"
                >
                  {/* Image */}
                  <div className="relative h-48 bg-gradient-to-br from-secondary-100 to-primary-100">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Car className="w-16 h-16 text-secondary-300" />
                    </div>
                    <span className="absolute top-3 right-3 chip text-xs">
                      {car.type}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-display font-semibold text-on-surface">
                          {car.name}
                        </h3>
                        <p className="text-sm text-on-surface-variant flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {car.location}
                        </p>
                      </div>
                    </div>

                    {/* Specs */}
                    <div className="flex items-center gap-4 mb-3 text-sm text-on-surface-variant">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {car.seats} seats
                      </span>
                      <span className="flex items-center gap-1">
                        <Settings className="w-4 h-4" />
                        {car.transmission}
                      </span>
                      <span className="flex items-center gap-1">
                        <Fuel className="w-4 h-4" />
                        {car.fuel}
                      </span>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {car.features.map((feature) => (
                        <span
                          key={feature}
                          className="text-xs text-on-surface-variant bg-surface-container rounded-full px-2 py-1"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Provider & Price */}
                    <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-on-surface-variant" />
                        <span className="text-sm text-on-surface-variant">
                          {car.provider}
                        </span>
                      </div>
                      <div>
                        <span className="font-display font-bold text-xl text-primary-600">
                          ${car.price}
                        </span>
                        <span className="text-caption text-on-surface-variant">
                          {" "}
                          / day
                        </span>
                      </div>
                    </div>

                    <button className="btn-primary w-full mt-4 text-sm py-2">
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredCars.length === 0 && (
              <div className="glass rounded-xl p-12 text-center">
                <p className="text-body-lg text-on-surface-variant">
                  No cars found matching your criteria.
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
                Partner with us
              </h2>
              <p className="text-body-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
                List your fleet and reach millions of travelers looking for reliable car rentals.
              </p>
              <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
                Become a Partner
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
