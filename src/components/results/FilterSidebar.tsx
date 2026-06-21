"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { airlines } from "@/lib/constants";

interface FilterSidebarProps {
  onFilterChange?: (filters: FilterState) => void;
}

interface FilterState {
  airlines: string[];
  stops: number[];
  priceRange: [number, number];
  departureTime: string;
}

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [filters, setFilters] = useState<FilterState>({
    airlines: [],
    stops: [],
    priceRange: [0, 5000],
    departureTime: "all",
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleAirline = (code: string) => {
    const newAirlines = filters.airlines.includes(code)
      ? filters.airlines.filter((a) => a !== code)
      : [...filters.airlines, code];
    const newFilters = { ...filters, airlines: newAirlines };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const toggleStops = (stops: number) => {
    const newStops = filters.stops.includes(stops)
      ? filters.stops.filter((s) => s !== stops)
      : [...filters.stops, stops];
    const newFilters = { ...filters, stops: newStops };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  return (
    <>
      {/* Mobile Filter Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden btn-secondary flex items-center gap-2 mb-4"
      >
        <SlidersHorizontal className="w-4 h-4" />
        Filters
      </button>

      {/* Desktop Sidebar */}
      <div className="hidden md:block glass rounded-xl p-5">
        <h2 className="font-display font-semibold text-lg text-on-surface mb-5">
          Filters
        </h2>
        <FilterContent
          filters={filters}
          toggleAirline={toggleAirline}
          toggleStops={toggleStops}
          setFilters={setFilters}
          onFilterChange={onFilterChange}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 glass-raised p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-semibold text-lg text-on-surface">
                Filters
              </h2>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-full hover:bg-white/40"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterContent
              filters={filters}
              toggleAirline={toggleAirline}
              toggleStops={toggleStops}
              setFilters={setFilters}
              onFilterChange={onFilterChange}
            />
          </div>
        </div>
      )}
    </>
  );
}

function FilterContent({
  filters,
  toggleAirline,
  toggleStops,
  setFilters,
  onFilterChange,
}: {
  filters: FilterState;
  toggleAirline: (code: string) => void;
  toggleStops: (stops: number) => void;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  onFilterChange?: (filters: FilterState) => void;
}) {
  return (
    <div className="space-y-6">
      {/* Stops */}
      <div>
        <h3 className="font-display font-semibold text-sm text-on-surface mb-3">
          Stops
        </h3>
        <div className="space-y-2">
          {[
            { value: 0, label: "Non-stop" },
            { value: 1, label: "1 Stop" },
            { value: 2, label: "2+ Stops" },
          ].map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.stops.includes(option.value)}
                onChange={() => toggleStops(option.value)}
                className="w-4 h-4 rounded border-outline-variant text-primary-600 focus:ring-primary-600"
              />
              <span className="text-sm text-on-surface">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Airlines */}
      <div>
        <h3 className="font-display font-semibold text-sm text-on-surface mb-3">
          Airlines
        </h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {airlines.map((airline) => (
            <label
              key={airline.code}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={filters.airlines.includes(airline.code)}
                onChange={() => toggleAirline(airline.code)}
                className="w-4 h-4 rounded border-outline-variant text-primary-600 focus:ring-primary-600"
              />
              <span className="text-sm text-on-surface">{airline.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Departure Time */}
      <div>
        <h3 className="font-display font-semibold text-sm text-on-surface mb-3">
          Departure Time
        </h3>
        <div className="space-y-2">
          {[
            { value: "all", label: "Any Time" },
            { value: "morning", label: "Morning (6AM - 12PM)" },
            { value: "afternoon", label: "Afternoon (12PM - 6PM)" },
            { value: "evening", label: "Evening (6PM - 12AM)" },
          ].map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="radio"
                name="departureTime"
                value={option.value}
                checked={filters.departureTime === option.value}
                onChange={(e) => {
                  const newFilters = { ...filters, departureTime: e.target.value };
                  setFilters(newFilters);
                  onFilterChange?.(newFilters);
                }}
                className="w-4 h-4 border-outline-variant text-primary-600 focus:ring-primary-600"
              />
              <span className="text-sm text-on-surface">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-display font-semibold text-sm text-on-surface mb-3">
          Price Range
        </h3>
        <div className="space-y-3">
          <input
            type="range"
            min="0"
            max="5000"
            value={filters.priceRange[1]}
            onChange={(e) => {
              const newFilters = {
                ...filters,
                priceRange: [0, parseInt(e.target.value)] as [number, number],
              };
              setFilters(newFilters);
              onFilterChange?.(newFilters);
            }}
            className="w-full accent-primary-600"
          />
          <div className="flex justify-between text-caption text-on-surface-variant">
            <span>$0</span>
            <span>${filters.priceRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
