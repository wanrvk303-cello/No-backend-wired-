"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Globe, Shield, Clock, Award, Users, Plane } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "500+ Destinations",
    description: "Fly to over 500 destinations worldwide with our extensive network of airline partners.",
  },
  {
    icon: Shield,
    title: "Secure Booking",
    description: "Your payment information is encrypted and secure with our PCI-compliant payment processing.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Our customer support team is available around the clock to assist you.",
  },
  {
    icon: Award,
    title: "Best Prices",
    description: "We compare hundreds of airlines to find you the best deals on every route.",
  },
  {
    icon: Users,
    title: "Trusted by Millions",
    description: "Over 2 million travelers have booked their flights with SkyBook.",
  },
  {
    icon: Plane,
    title: "Instant Confirmation",
    description: "Receive instant booking confirmation and e-tickets via email.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Why Choose SkyBook
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              We&apos;re committed to making your travel experience seamless, affordable, and enjoyable.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="glass rounded-xl p-6">
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="glass rounded-2xl p-12 text-center">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Ready to start your journey?
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8">
              Book your next flight with SkyBook today.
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
