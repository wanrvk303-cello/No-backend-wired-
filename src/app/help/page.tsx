"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Accordion } from "@/components/ui";
import { faqData } from "@/lib/constants";
import { HelpCircle, MessageSquare, Phone, Mail } from "lucide-react";

export default function HelpPage() {
  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Help Center
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Find answers to frequently asked questions or contact our support team.
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            <div className="glass rounded-xl p-6 text-center">
              <HelpCircle className="w-8 h-8 text-primary-600 mx-auto mb-3" />
              <h3 className="font-display font-semibold text-on-surface mb-1">FAQ</h3>
              <p className="text-sm text-on-surface-variant">Browse common questions</p>
            </div>
            <div className="glass rounded-xl p-6 text-center">
              <MessageSquare className="w-8 h-8 text-primary-600 mx-auto mb-3" />
              <h3 className="font-display font-semibold text-on-surface mb-1">Live Chat</h3>
              <p className="text-sm text-on-surface-variant">Chat with support</p>
            </div>
            <div className="glass rounded-xl p-6 text-center">
              <Phone className="w-8 h-8 text-primary-600 mx-auto mb-3" />
              <h3 className="font-display font-semibold text-on-surface mb-1">Call Us</h3>
              <p className="text-sm text-on-surface-variant">+1 (555) 123-4567</p>
            </div>
          </div>

          {/* FAQ */}
          <h2 className="font-display font-semibold text-xl text-on-surface mb-6">
            Frequently Asked Questions
          </h2>
          <Accordion
            items={faqData.map((faq) => ({
              title: faq.question,
              content: (
                <p className="text-body-md text-on-surface-variant">{faq.answer}</p>
              ),
            }))}
          />

          {/* Contact */}
          <div className="glass rounded-xl p-8 mt-12 text-center">
            <h2 className="font-display font-semibold text-xl text-on-surface mb-4">
              Still need help?
            </h2>
            <p className="text-body-md text-on-surface-variant mb-6">
              Our support team is available 24/7 to assist you.
            </p>
            <a href="/contact" className="btn-primary inline-flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Contact Support
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
