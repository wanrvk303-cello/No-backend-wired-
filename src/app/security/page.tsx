"use client";

import { Header, Footer } from "@/components/layout";
import { Tabs } from "@/components/ui";
import { Shield, Lock, Eye, Server, User, Mail } from "lucide-react";

export default function SecurityPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Security & Privacy
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Your security is our top priority. Learn how we protect your data.
            </p>
          </div>

          {/* Security Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="glass rounded-xl p-6">
              <Shield className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                End-to-End Encryption
              </h3>
              <p className="text-body-md text-on-surface-variant">
                All data is encrypted in transit and at rest using industry-standard AES-256 encryption.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <Lock className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                PCI Compliance
              </h3>
              <p className="text-body-md text-on-surface-variant">
                We are PCI DSS compliant, ensuring your payment information is always secure.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <Eye className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                No Data Selling
              </h3>
              <p className="text-body-md text-on-surface-variant">
                We never sell your personal data to third parties. Your privacy matters.
              </p>
            </div>
            <div className="glass rounded-xl p-6">
              <Server className="w-10 h-10 text-primary-600 mb-4" />
              <h3 className="font-display font-semibold text-lg text-on-surface mb-2">
                Secure Infrastructure
              </h3>
              <p className="text-body-md text-on-surface-variant">
                Our infrastructure is hosted on secure, SOC 2 compliant cloud providers.
              </p>
            </div>
          </div>

          {/* Data We Collect */}
          <div className="glass rounded-xl p-8 mb-8">
            <h2 className="font-display font-semibold text-xl text-on-surface mb-6">
              Data We Collect
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-primary-600 mt-0.5" />
                <div>
                  <div className="font-display font-semibold text-on-surface">
                    Account Information
                  </div>
                  <div className="text-sm text-on-surface-variant">
                    Name, email address, and phone number for booking management.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-primary-600 mt-0.5" />
                <div>
                  <div className="font-display font-semibold text-on-surface">
                    Travel Information
                  </div>
                  <div className="text-sm text-on-surface-variant">
                    Passport details and travel preferences for flight bookings.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary-600 mt-0.5" />
                <div>
                  <div className="font-display font-semibold text-on-surface">
                    Payment Information
                  </div>
                  <div className="text-sm text-on-surface-variant">
                    Processed securely via Stripe. We never store card numbers.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="glass rounded-xl p-8 text-center">
            <h2 className="font-display font-semibold text-xl text-on-surface mb-4">
              Questions about security?
            </h2>
            <p className="text-body-md text-on-surface-variant mb-6">
              Contact our security team at{" "}
              <span className="text-primary-600">security@skybook.com</span>
            </p>
            <a href="/contact" className="btn-secondary inline-flex items-center gap-2">
              Contact Support
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
