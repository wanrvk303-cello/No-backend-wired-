"use client";

import { Header, Footer } from "@/components/layout";
import { Plane, Shield, Lock, Globe, Award, Users, Star, Heart, Leaf } from "lucide-react";

export default function StatusPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              System Status
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Real-time status of all SkyBook services.
            </p>
          </div>

          {/* Overall Status */}
          <div className="glass rounded-xl p-6 mb-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="font-display font-semibold text-green-600">
                All Systems Operational
              </span>
            </div>
            <p className="text-sm text-on-surface-variant">
              Last updated: {new Date().toLocaleString()}
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            {[
              { name: "Flight Search", status: "operational", uptime: "99.99%" },
              { name: "Booking System", status: "operational", uptime: "99.98%" },
              { name: "Payment Processing", status: "operational", uptime: "99.99%" },
              { name: "User Authentication", status: "operational", uptime: "99.97%" },
              { name: "Email Notifications", status: "operational", uptime: "99.95%" },
              { name: "Mobile App", status: "operational", uptime: "99.99%" },
              { name: "API", status: "operational", uptime: "99.98%" },
            ].map((service) => (
              <div
                key={service.name}
                className="glass rounded-xl p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      service.status === "operational"
                        ? "bg-green-500"
                        : "bg-amber-500"
                    }`}
                  />
                  <span className="font-display font-medium text-on-surface">
                    {service.name}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-on-surface-variant">
                    {service.uptime} uptime
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      service.status === "operational"
                        ? "text-green-600"
                        : "text-amber-600"
                    }`}
                  >
                    {service.status === "operational"
                      ? "Operational"
                      : "Degraded"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Subscribe */}
          <div className="glass rounded-xl p-8 mt-8 text-center">
            <h2 className="font-display font-semibold text-lg text-on-surface mb-4">
              Subscribe to Updates
            </h2>
            <p className="text-body-md text-on-surface-variant mb-6">
              Get notified when there are service disruptions.
            </p>
            <button className="btn-primary">
              Subscribe to Status Page
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
