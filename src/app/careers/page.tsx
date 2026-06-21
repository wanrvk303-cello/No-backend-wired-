"use client";

import { Header, Footer } from "@/components/layout";
import { Plane, Clock, MapPin, Users, Star, Briefcase, Heart, Globe } from "lucide-react";

const positions = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Build beautiful, performant user interfaces for millions of travelers.",
  },
  {
    id: "2",
    title: "Backend Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Design and implement scalable backend systems for our booking platform.",
  },
  {
    id: "3",
    title: "Product Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Create intuitive and delightful user experiences for travel booking.",
  },
  {
    id: "4",
    title: "Data Scientist",
    department: "Data",
    location: "Remote",
    type: "Full-time",
    description: "Build ML models to optimize pricing and recommendations.",
  },
  {
    id: "5",
    title: "Customer Support Lead",
    department: "Operations",
    location: "New York, NY",
    type: "Full-time",
    description: "Lead our customer support team and ensure exceptional service.",
  },
  {
    id: "6",
    title: "Marketing Manager",
    department: "Marketing",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Drive growth through innovative marketing campaigns.",
  },
];

const benefits = [
  { icon: Heart, title: "Health & Wellness", description: "Comprehensive health insurance and wellness programs" },
  { icon: Globe, title: "Travel Perks", description: "Annual travel credits and discounted flights" },
  { icon: Briefcase, title: "Flexible Work", description: "Remote-friendly with flexible working hours" },
  { icon: Star, title: "Growth", description: "Learning budget and career development opportunities" },
];

export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Careers at SkyBook
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Join our team and help transform the way the world travels.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="glass rounded-xl p-6">
                  <Icon className="w-8 h-8 text-primary-600 mb-3" />
                  <h3 className="font-display font-semibold text-on-surface mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant">{benefit.description}</p>
                </div>
              );
            })}
          </div>

          {/* Open Positions */}
          <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-8">
            Open Positions
          </h2>
          <div className="space-y-4 mb-12">
            {positions.map((position) => (
              <div
                key={position.id}
                className="glass rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:shadow-glass-hover transition-all cursor-pointer"
              >
                <div>
                  <h3 className="font-display font-semibold text-lg text-on-surface mb-1">
                    {position.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-on-surface-variant">
                    <span className="chip">{position.department}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {position.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {position.type}
                    </span>
                  </div>
                  <p className="text-sm text-on-surface-variant mt-2">
                    {position.description}
                  </p>
                </div>
                <button className="btn-primary whitespace-nowrap">
                  Apply Now
                </button>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="glass rounded-2xl p-12 text-center">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Don&apos;t see your role?
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8">
              Send us your resume and we&apos;ll keep you in mind for future openings.
            </p>
            <a href="/contact" className="btn-secondary inline-flex items-center gap-2">
              Contact Us
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
