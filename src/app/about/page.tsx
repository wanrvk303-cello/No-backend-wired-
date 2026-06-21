"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Plane, Users, Globe, Shield, Heart, Award } from "lucide-react";

const stats = [
  { label: "Happy Travelers", value: "2M+", icon: Users },
  { label: "Destinations", value: "500+", icon: Globe },
  { label: "Airlines", value: "200+", icon: Plane },
  { label: "Countries", value: "190+", icon: Globe },
];

const values = [
  {
    icon: Shield,
    title: "Trust & Safety",
    description: "Your security is our priority. All bookings are protected with industry-standard encryption.",
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "We're here to help 24/7. Our support team ensures your journey is smooth from start to finish.",
  },
  {
    icon: Award,
    title: "Best Prices",
    description: "We compare hundreds of airlines to find you the best deals on every route.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              About SkyBook
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              We&apos;re on a mission to make travel accessible, affordable, and enjoyable for
              everyone. SkyBook connects you with the world&apos;s best airlines at the best prices.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="glass rounded-xl p-6 text-center">
                  <Icon className="w-8 h-8 text-primary-600 mx-auto mb-3" />
                  <div className="font-display font-bold text-2xl text-on-surface mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-on-surface-variant">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-8 text-center">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div key={value.title} className="glass rounded-xl p-6">
                    <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                      {value.title}
                    </h3>
                    <p className="text-body-md text-on-surface-variant">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="glass rounded-2xl p-12 text-center">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Ready to explore?
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8">
              Start your journey with SkyBook today.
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
