"use client";

import { Header, Footer } from "@/components/layout";
import { FileText, CreditCard, Plane, Users } from "lucide-react";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-8">
            Terms of Service
          </h1>

          <div className="space-y-8">
            {/* Intro */}
            <div className="glass rounded-xl p-6">
              <p className="text-body-md text-on-surface-variant">
                Welcome to SkyBook. By using our flight booking platform, you agree to these
                Terms of Service. Please read them carefully before booking.
              </p>
            </div>

            {/* Booking Terms */}
            <section>
              <h2 className="font-display font-semibold text-xl text-on-surface mb-4 flex items-center gap-2">
                <Plane className="w-5 h-5 text-primary-600" />
                Booking Terms
              </h2>
              <div className="glass rounded-xl p-6 space-y-3">
                <ul className="list-disc list-inside text-body-md text-on-surface-variant space-y-2">
                  <li>All bookings are subject to availability and airline confirmation</li>
                  <li>Prices may change until payment is complete</li>
                  <li>You are responsible for providing accurate passenger information</li>
                  <li>Passport and visa requirements are your responsibility</li>
                </ul>
              </div>
            </section>

            {/* Payment Terms */}
            <section>
              <h2 className="font-display font-semibold text-xl text-on-surface mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary-600" />
                Payment Terms
              </h2>
              <div className="glass rounded-xl p-6 space-y-3">
                <ul className="list-disc list-inside text-body-md text-on-surface-variant space-y-2">
                  <li>Payment is processed securely via Stripe</li>
                  <li>Full payment is required at time of booking</li>
                  <li>Cancellation policies vary by airline and fare type</li>
                  <li>Refunds are processed within 5-10 business days</li>
                </ul>
              </div>
            </section>

            {/* Cancellation Policy */}
            <section>
              <h2 className="font-display font-semibold text-xl text-on-surface mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary-600" />
                Cancellation Policy
              </h2>
              <div className="glass rounded-xl p-6 space-y-3">
                <p className="text-body-md text-on-surface-variant">
                  Cancellation policies depend on the airline and fare type selected. Some fares
                  may be non-refundable. Please review the fare rules before completing your
                  booking. Service fees may apply.
                </p>
              </div>
            </section>

            {/* User Responsibilities */}
            <section>
              <h2 className="font-display font-semibold text-xl text-on-surface mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary-600" />
                User Responsibilities
              </h2>
              <div className="glass rounded-xl p-6 space-y-3">
                <ul className="list-disc list-inside text-body-md text-on-surface-variant space-y-2">
                  <li>You must be at least 18 years old to make a booking</li>
                  <li>You are responsible for maintaining account security</li>
                  <li>You agree not to use the platform for fraudulent purposes</li>
                </ul>
              </div>
            </section>

            {/* Contact */}
            <div className="glass rounded-xl p-6">
              <p className="text-body-md text-on-surface-variant">
                For questions about these Terms, please contact us at{" "}
                <span className="text-primary-600">legal@skybook.com</span>.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
