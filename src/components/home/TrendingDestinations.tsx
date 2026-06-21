import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DestinationCard } from "./DestinationCard";
import { trendingDestinations } from "@/lib/constants";

export function TrendingDestinations() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-container mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-2">
              Trending Destinations
            </h2>
            <p className="text-body-lg text-on-surface-variant">
              Hand-picked escapes favored by world travelers this season.
            </p>
          </div>
          <Link
            href="/destinations"
            className="hidden md:flex items-center gap-1 text-primary-600 font-display font-medium text-sm hover:text-primary-700 transition-colors"
          >
            Explore all
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trendingDestinations.map((dest) => (
            <DestinationCard
              key={dest.city}
              city={dest.city}
              country={dest.country}
              description={dest.description}
              price={dest.price}
              image={dest.image}
              tags={dest.tags}
            />
          ))}
        </div>

        {/* Mobile Explore All */}
        <div className="mt-6 text-center md:hidden">
          <Link
            href="/destinations"
            className="inline-flex items-center gap-1 text-primary-600 font-display font-medium text-sm"
          >
            Explore all destinations
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
