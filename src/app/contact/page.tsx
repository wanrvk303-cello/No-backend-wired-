"use client";

import { Header, Footer } from "@/components/layout";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-container mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Contact Us
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Have questions? We&apos;d love to hear from you. Send us a message and we&apos;ll
              respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="font-display font-semibold text-xl text-on-surface mb-6">
                  Get in Touch
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-on-surface">Email</div>
                      <div className="text-on-surface-variant">support@skybook.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-on-surface">Phone</div>
                      <div className="text-on-surface-variant">+1 (555) 123-4567</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-on-surface">Address</div>
                      <div className="text-on-surface-variant">
                        123 Aviation Boulevard
                        <br />
                        San Francisco, CA 94102
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass rounded-xl p-6">
              <h2 className="font-display font-semibold text-xl text-on-surface mb-6">
                Send a Message
              </h2>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                      First Name
                    </label>
                    <input type="text" className="glass-input w-full" placeholder="Alex" />
                  </div>
                  <div>
                    <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                      Last Name
                    </label>
                    <input type="text" className="glass-input w-full" placeholder="Rivera" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input type="email" className="glass-input w-full" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                    Subject
                  </label>
                  <input type="text" className="glass-input w-full" placeholder="How can we help?" />
                </div>
                <div>
                  <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    className="glass-input w-full resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>
                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
