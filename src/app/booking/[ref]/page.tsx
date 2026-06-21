"use client";

import { use } from "react";
import Link from "next/link";
import { Header, Footer } from "@/components/layout";
import { Check, Download, Plane, ArrowRight } from "lucide-react";
import { formatPrice, formatTime, formatDate } from "@/lib/utils";

// Mock booking data
const mockBooking = {
  booking_ref: "SKY-ABC123",
  status: "confirmed" as const,
  total_cents: 169820,
  currency: "USD",
  flight: {
    airline_name: "British Airways",
    flight_number: "BA178",
    origin_airport: "LHR",
    destination_airport: "JFK",
    departure_time: "2024-12-12T09:30:00Z",
    arrival_time: "2024-12-12T12:45:00Z",
    cabin_class: "business" as const,
  },
  passenger: {
    first_name: "Julian",
    last_name: "Sterling",
  },
};

export default function BookingConfirmationPage({
  params,
}: {
  params: Promise<{ ref: string }>;
}) {
  const { ref } = use(params);
  const booking = mockBooking;

  return (
    <>
      <Header isLoggedIn />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Success Icon */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-2">
              Booking Confirmed!
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              Your flight has been booked successfully. A confirmation email has been sent.
            </p>
          </div>

          {/* Booking Card */}
          <div className="glass-raised rounded-2xl overflow-hidden mb-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-500 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-display font-semibold uppercase tracking-wider opacity-80 mb-1">
                    Booking Reference
                  </div>
                  <div className="font-display font-bold text-2xl">
                    {booking.booking_ref}
                  </div>
                </div>
                <div className="chip bg-white/20 text-white">
                  {booking.status.toUpperCase()}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Flight Info */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <Plane className="w-5 h-5 text-primary-600" />
                </div>
                <div className="flex-1">
                  <div className="font-display font-semibold text-on-surface">
                    {booking.flight.airline_name} · {booking.flight.flight_number}
                  </div>
                  <div className="text-sm text-on-surface-variant capitalize">
                    {booking.flight.cabin_class.replace("_", " ")} Class
                  </div>
                </div>
              </div>

              {/* Route */}
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="font-display font-bold text-xl text-on-surface">
                    {formatTime(booking.flight.departure_time)}
                  </div>
                  <div className="font-display font-semibold text-sm">{booking.flight.origin_airport}</div>
                </div>
                <div className="flex-1 flex items-center gap-2">
                  <div className="flex-1 h-px bg-primary-200" />
                  <Plane className="w-4 h-4 text-primary-600 rotate-90" />
                  <div className="flex-1 h-px bg-primary-200" />
                </div>
                <div className="text-center">
                  <div className="font-display font-bold text-xl text-on-surface">
                    {formatTime(booking.flight.arrival_time)}
                  </div>
                  <div className="font-display font-semibold text-sm">{booking.flight.destination_airport}</div>
                </div>
              </div>

              {/* Passenger */}
              <div className="pt-4 border-t border-white/20">
                <div className="text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-1">
                  Passenger
                </div>
                <div className="font-display font-semibold text-on-surface">
                  {booking.passenger.first_name} {booking.passenger.last_name}
                </div>
              </div>

              {/* Total */}
              <div className="pt-4 border-t border-white/20 flex justify-between items-center">
                <span className="font-display font-semibold text-on-surface">Total Paid</span>
                <span className="font-display font-bold text-2xl text-primary-600">
                  {formatPrice(booking.total_cents)}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
              <Download className="w-4 h-4" />
              Download E-Ticket
            </button>
            <Link
              href="/dashboard"
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              View My Trips
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
