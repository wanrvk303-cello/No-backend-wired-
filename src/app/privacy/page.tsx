"use client";

import { Header, Footer } from "@/components/layout";
import { Shield, Lock, Eye, Server } from "lucide-react";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-8">
            Privacy Policy
          </h1>

          <div className="space-y-8">
            {/* Intro */}
            <div className="glass rounded-xl p-6">
              <p className="text-body-md text-on-surface-variant">
                At SkyBook, we take your privacy seriously. This Privacy Policy explains how we
                collect, use, disclose, and safeguard your information when you use our flight
                booking platform.
              </p>
            </div>

            {/* Data Collection */}
            <section>
              <h2 className="font-display font-semibold text-xl text-on-surface mb-4 flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary-600" />
                Information We Collect
              </h2>
              <div className="glass rounded-xl p-6 space-y-3">
                <p className="text-body-md text-on-surface-variant">
                  We may collect information that you provide directly, including:
                </p>
                <ul className="list-disc list-inside text-body-md text-on-surface-variant space-y-2">
                  <li>Name, email address, and contact information</li>
                  <li>Passport and travel document details</li>
                  <li>Payment information (processed securely via Stripe)</li>
                  <li>Flight search and booking history</li>
                </ul>
              </div>
            </section>

            {/* Data Usage */}
            <section>
              <h2 className="font-display font-semibold text-xl text-on-surface mb-4 flex items-center gap-2">
                <Server className="w-5 h-5 text-primary-600" />
                How We Use Your Information
              </h2>
              <div className="glass rounded-xl p-6 space-y-3">
                <ul className="list-disc list-inside text-body-md text-on-surface-variant space-y-2">
                  <li>Process and manage your flight bookings</li>
                  <li>Send booking confirmations and travel updates</li>
                  <li>Improve our services and user experience</li>
                  <li>Communicate with you about promotions and offers</li>
                </ul>
              </div>
            </section>

            {/* Data Security */}
            <section>
              <h2 className="font-display font-semibold text-xl text-on-surface mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary-600" />
                Data Security
              </h2>
              <div className="glass rounded-xl p-6 space-y-3">
                <p className="text-body-md text-on-surface-variant">
                  We implement industry-standard security measures to protect your personal
                  information. All data is encrypted in transit and at rest, and we use secure
                  payment processing through Stripe.
                </p>
              </div>
            </section>

            {/* Contact */}
            <section>
              <h2 className="font-display font-semibold text-xl text-on-surface mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary-600" />
                Contact Us
              </h2>
              <div className="glass rounded-xl p-6">
                <p className="text-body-md text-on-surface-variant">
                  If you have any questions about this Privacy Policy, please contact us at{" "}
                  <span className="text-primary-600">privacy@skybook.com</span>.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
