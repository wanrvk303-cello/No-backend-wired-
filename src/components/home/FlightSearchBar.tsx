"use client";

import { useState } from "react";
import { Plane, MapPin, Calendar, Users, Search } from "lucide-react";
import { airports } from "@/lib/constants";

interface FlightSearchBarProps {
  onSearch?: (params: {
    origin: string;
    destination: string;
    dates: string;
    passengers: string;
  }) => void;
}

export function FlightSearchBar({ onSearch }: FlightSearchBarProps) {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState("");
  const [passengers, setPassengers] = useState("1 Adult");

  const [showOriginDropdown, setShowOriginDropdown] = useState(false);
  const [showDestinationDropdown, setShowDestinationDropdown] = useState(false);

  const filteredOriginAirports = airports.filter(
    (a) =>
      a.code.toLowerCase().includes(origin.toLowerCase()) ||
      a.city.toLowerCase().includes(origin.toLowerCase())
  );

  const filteredDestinationAirports = airports.filter(
    (a) =>
      a.code.toLowerCase().includes(destination.toLowerCase()) ||
      a.city.toLowerCase().includes(destination.toLowerCase())
  );

  const handleSearch = () => {
    onSearch?.({ origin, destination, dates, passengers });
  };

  return (
    <div className="glass-raised rounded-2xl p-4 md:p-6 max-w-5xl mx-auto -mt-20 relative z-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Origin */}
        <div className="relative">
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            From where?
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input
              type="text"
              value={origin}
              onChange={(e) => {
                setOrigin(e.target.value);
                setShowOriginDropdown(true);
              }}
              onFocus={() => setShowOriginDropdown(true)}
              onBlur={() => setTimeout(() => setShowOriginDropdown(false), 200)}
              placeholder="London, LHR"
              className="glass-input w-full pl-10 pr-4"
            />
          </div>
          {showOriginDropdown && origin && (
            <div className="absolute top-full left-0 right-0 mt-1 glass-raised rounded-lg overflow-hidden z-50 max-h-60 overflow-y-auto">
              {filteredOriginAirports.map((airport) => (
                <button
                  key={airport.code}
                  className="w-full px-4 py-3 text-left hover:bg-white/40 transition-colors flex items-center gap-3"
                  onClick={() => {
                    setOrigin(`${airport.city}, ${airport.code}`);
                    setShowOriginDropdown(false);
                  }}
                >
                  <Plane className="w-4 h-4 text-primary-600" />
                  <div>
                    <div className="font-medium text-sm">{airport.city}</div>
                    <div className="text-xs text-on-surface-variant">
                      {airport.code} — {airport.name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Destination */}
        <div className="relative">
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            To where?
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input
              type="text"
              value={destination}
              onChange={(e) => {
                setDestination(e.target.value);
                setShowDestinationDropdown(true);
              }}
              onFocus={() => setShowDestinationDropdown(true)}
              onBlur={() => setTimeout(() => setShowDestinationDropdown(false), 200)}
              placeholder="New York, JFK"
              className="glass-input w-full pl-10 pr-4"
            />
          </div>
          {showDestinationDropdown && destination && (
            <div className="absolute top-full left-0 right-0 mt-1 glass-raised rounded-lg overflow-hidden z-50 max-h-60 overflow-y-auto">
              {filteredDestinationAirports.map((airport) => (
                <button
                  key={airport.code}
                  className="w-full px-4 py-3 text-left hover:bg-white/40 transition-colors flex items-center gap-3"
                  onClick={() => {
                    setDestination(`${airport.city}, ${airport.code}`);
                    setShowDestinationDropdown(false);
                  }}
                >
                  <Plane className="w-4 h-4 text-primary-600" />
                  <div>
                    <div className="font-medium text-sm">{airport.city}</div>
                    <div className="text-xs text-on-surface-variant">
                      {airport.code} — {airport.name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dates */}
        <div>
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            Departure - Return
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input
              type="text"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              placeholder="Dec 12 - Dec 24"
              className="glass-input w-full pl-10 pr-4"
            />
          </div>
        </div>

        {/* Passengers */}
        <div>
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            Passengers
          </label>
          <div className="relative">
            <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input
              type="text"
              value={passengers}
              onChange={(e) => setPassengers(e.target.value)}
              placeholder="1 Adult"
              className="glass-input w-full pl-10 pr-4"
            />
          </div>
        </div>
      </div>

      {/* Search Button */}
      <div className="mt-4 flex justify-end">
        <button
          onClick={handleSearch}
          className="btn-primary flex items-center gap-2"
        >
          <Search className="w-4 h-4" />
          Search Flights
        </button>
      </div>
    </div>
  );
}
