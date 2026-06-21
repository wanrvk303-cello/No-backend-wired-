"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Header, Footer } from "@/components/layout";
import { PassengerForm, PaymentForm, OrderSummary } from "@/components/booking";
import type { Flight, PassengerInfo, PaymentInfo } from "@/types";

const passengerSchema = z.object({
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  email: z.string().email("Valid email is required"),
  passport_number: z.string().min(1, "Passport number is required"),
  date_of_birth: z.string().min(1, "Date of birth is required"),
  nationality: z.string().min(1, "Nationality is required"),
});

const paymentSchema = z.object({
  card_number: z.string().min(16, "Valid card number is required"),
  expiry_date: z.string().min(5, "Valid expiry date is required"),
  cvv: z.string().min(3, "Valid CVV is required"),
  cardholder_name: z.string().min(1, "Cardholder name is required"),
});

const bookingSchema = passengerSchema.merge(paymentSchema);
type BookingFormData = z.infer<typeof bookingSchema>;

// Mock flight data
const mockFlight: Flight = {
  id: "1",
  airline_code: "BA",
  airline_name: "British Airways",
  flight_number: "BA178",
  origin_airport: "LHR",
  destination_airport: "JFK",
  departure_time: "2024-12-12T09:30:00Z",
  arrival_time: "2024-12-12T12:45:00Z",
  duration_minutes: 435,
  stops: 0,
  aircraft_type: "Boeing 777",
  cabin_class: "business",
  price_cents: 146920,
  currency: "USD",
  seats_available: 12,
  baggage_allowance: "2 bags, 32kg each",
  amenities: ["Wi-Fi", "In-flight entertainment", "Lie-flat seats"],
  status: "active",
};

export default function BookingPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    // TODO: Integrate with InsForge backend
    console.log("Booking data:", data);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    // Redirect to confirmation page
  };

  return (
    <>
      <Header />
      <main className="flex-1 py-8 px-4">
        <div className="max-w-container mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-2">
              Finalize Your Journey
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              Review your flight details and secure your seat. You&apos;re just moments away
              from 30,000 feet.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="flex-1 space-y-6">
              <PassengerForm
                register={register}
                errors={{
                  first_name: errors.first_name,
                  last_name: errors.last_name,
                  email: errors.email,
                  passport_number: errors.passport_number,
                  date_of_birth: errors.date_of_birth,
                  nationality: errors.nationality,
                }}
              />
              <PaymentForm
                register={register}
                errors={{
                  card_number: errors.card_number,
                  expiry_date: errors.expiry_date,
                  cvv: errors.cvv,
                  cardholder_name: errors.cardholder_name,
                }}
              />
            </form>

            {/* Order Summary Sidebar */}
            <div className="lg:w-96 flex-shrink-0">
              <div className="lg:sticky lg:top-24">
                <OrderSummary flight={mockFlight} />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
