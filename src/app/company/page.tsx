"use client";

import { Header, Footer } from "@/components/layout";
import { Plane, Clock, MapPin, Users, Star, Globe, Award, Shield } from "lucide-react";

const stats = [
  { label: "Happy Travelers", value: "2M+", icon: Users },
  { label: "Destinations", value: "500+", icon: Globe },
  { label: "Airlines", value: "200+", icon: Plane },
  { label: "Countries", value: "190+", icon: Globe },
];

const team = [
  {
    name: "Sarah Chen",
    role: "CEO & Co-founder",
    description: "Former airline executive with 15+ years in travel industry.",
  },
  {
    name: "Michael Rodriguez",
    role: "CTO & Co-founder",
    description: "Tech veteran who built booking systems for major airlines.",
  },
  {
    name: "Emily Watson",
    role: "Head of Product",
    description: "Passionate about creating seamless travel experiences.",
  },
  {
    name: "David Kim",
    role: "Head of Design",
    description: "Award-winning designer focused on user-centered design.",
  },
];

export default function CompanyPage() {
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
              everyone. Founded in 2020, SkyBook has grown to serve millions of travelers worldwide.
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

          {/* Mission */}
          <div className="glass rounded-2xl p-8 mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
                  Our Mission
                </h2>
                <p className="text-body-lg text-on-surface-variant mb-4">
                  We believe everyone deserves access to affordable travel. Our platform
                  connects travelers with the best deals from hundreds of airlines, making
                  it easy to find and book flights that fit your budget.
                </p>
                <p className="text-body-md text-on-surface-variant">
                  Through technology and innovation, we&apos;re transforming the way people
                  discover, compare, and book flights around the world.
                </p>
              </div>
              <div className="h-64 bg-surface-container rounded-xl" />
            </div>
          </div>

          {/* Values */}
          <div className="mb-16">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-8 text-center">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass rounded-xl p-6">
                <Shield className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                  Trust & Safety
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  Your security is our priority. All bookings are protected with industry-standard encryption.
                </p>
              </div>
              <div className="glass rounded-xl p-6">
                <Star className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                  Customer First
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  We&apos;re here to help 24/7. Our support team ensures your journey is smooth from start to finish.
                </p>
              </div>
              <div className="glass rounded-xl p-6">
                <Award className="w-10 h-10 text-primary-600 mb-4" />
                <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                  Best Prices
                </h3>
                <p className="text-body-md text-on-surface-variant">
                  We compare hundreds of airlines to find you the best deals on every route.
                </p>
              </div>
            </div>
          </div>

          {/* Team */}
          <div className="mb-16">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-8 text-center">
              Leadership Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <div key={member.name} className="glass rounded-xl p-6 text-center">
                  <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                    <span className="font-display font-bold text-xl text-primary-600">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-on-surface mb-1">
                    {member.name}
                  </h3>
                  <div className="text-caption text-primary-600 mb-2">{member.role}</div>
                  <p className="text-sm text-on-surface-variant">{member.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="glass rounded-2xl p-12 text-center">
            <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Join our journey
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-8">
              We&apos;re always looking for talented people to join our team.
            </p>
            <a href="/careers" className="btn-primary inline-flex items-center gap-2">
              View Open Positions
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
