"use client";

import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Plane, Clock, MapPin, Users, Star, Globe, Award, Shield, Heart, Leaf } from "lucide-react";

const initiatives = [
  {
    icon: Leaf,
    title: "Carbon Offset Program",
    description: "Offset your flight's carbon emissions through our partnership with leading environmental organizations.",
  },
  {
    icon: Globe,
    title: "Sustainable Aviation",
    description: "We prioritize airlines committed to reducing their carbon footprint and using sustainable fuels.",
  },
  {
    icon: Heart,
    title: "Community Support",
    description: "We donate a portion of every booking to support education and healthcare in underserved communities.",
  },
  {
    icon: Shield,
    title: "Ethical Business",
    description: "We are committed to fair labor practices, diversity, and ethical business operations.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Sustainability
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              We&apos;re committed to making travel more sustainable and environmentally responsible.
            </p>
          </div>

          {/* Initiatives */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {initiatives.map((initiative) => {
              const Icon = initiative.icon;
              return (
                <div key={initiative.title} className="glass rounded-xl p-6">
                  <Icon className="w-10 h-10 text-primary-600 mb-4" />
                  <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                    {initiative.title}
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    {initiative.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Impact Numbers */}
          <div className="glass rounded-2xl p-8 mb-16">
            <h2 className="font-display font-semibold text-xl text-on-surface mb-6 text-center">
              Our Impact
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="font-display font-bold text-3xl text-primary-600 mb-1">
                  50K+
                </div>
                <div className="text-sm text-on-surface-variant">
                  Trees Planted
                </div>
              </div>
              <div className="text-center">
                <div className="font-display font-bold text-3xl text-primary-600 mb-1">
                  100K+
                </div>
                <div className="text-sm text-on-surface-variant">
                  Tons CO2 Offset
                </div>
              </div>
              <div className="text-center">
                <div className="font-display font-bold text-3xl text-primary-600 mb-1">
                  $2M+
                </div>
                <div className="text-sm text-on-surface-variant">
                  Donated to Communities
                </div>
              </div>
              <div className="text-center">
                <div className="font-display font-bold text-3xl text-primary-600 mb-1">
                  100%
                </div>
                <div className="text-sm text-on-surface-variant">
                  Renewable Energy
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="glass rounded-2xl p-12 text-center">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Travel sustainably with SkyBook
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8">
              Every booking contributes to our carbon offset program.
            </p>
            <Link href="/" className="btn-primary inline-flex items-center gap-2">
              <Plane className="w-4 h-4" />
              Book a Flight
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
