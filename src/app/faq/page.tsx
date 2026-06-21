"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Tabs, Accordion } from "@/components/ui";
import { Plane, Clock, MapPin, Users, Star, Shield, CreditCard, HelpCircle } from "lucide-react";

const faqSections = [
  {
    title: "Booking",
    items: [
      {
        question: "How do I book a flight?",
        answer: "Search for your desired route and dates, select a flight, fill in passenger details, and complete payment. You'll receive a confirmation email instantly.",
      },
      {
        question: "Can I book for someone else?",
        answer: "Yes, you can book flights for other passengers. Simply enter their details during the booking process.",
      },
      {
        question: "How far in advance can I book?",
        answer: "You can book flights up to 330 days in advance, depending on airline availability.",
      },
    ],
  },
  {
    title: "Payment",
    items: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit and debit cards (Visa, Mastercard, American Express) through our secure payment partner Stripe.",
      },
      {
        question: "Is my payment secure?",
        answer: "Yes, all payments are processed through Stripe, which is PCI DSS compliant. We never store your card information.",
      },
      {
        question: "Can I pay in installments?",
        answer: "Currently, we require full payment at the time of booking. We're working on adding installment options in the future.",
      },
    ],
  },
  {
    title: "Changes & Cancellations",
    items: [
      {
        question: "Can I change my booking?",
        answer: "It depends on your fare type. Flexible fares allow free changes. Other fares may have change fees. Check your booking details.",
      },
      {
        question: "How do I cancel my booking?",
        answer: "You can cancel your booking from your dashboard. Cancellation fees may apply depending on your fare type.",
      },
      {
        question: "Will I get a refund?",
        answer: "Refund policies vary by fare type. Flexible fares offer full refunds. Other fares may have partial or no refunds.",
      },
    ],
  },
  {
    title: "Travel",
    items: [
      {
        question: "Do I need to print my ticket?",
        answer: "No, e-tickets are sent to your email and accessible in your dashboard. You can show the e-ticket on your phone at check-in.",
      },
      {
        question: "How early should I arrive at the airport?",
        answer: "For domestic flights, arrive 2 hours before departure. For international flights, arrive 3 hours before departure.",
      },
      {
        question: "What is the baggage allowance?",
        answer: "Baggage allowances vary by airline and fare type. Check your booking confirmation for specific details.",
      },
    ],
  },
];

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState("booking");

  const tabs = faqSections.map((section) => ({
    value: section.title.toLowerCase(),
    label: section.title,
  }));

  const activeSection = faqSections.find(
    (section) => section.title.toLowerCase() === activeTab
  );

  return (
    <>
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Find answers to common questions about booking, payments, and travel.
            </p>
          </div>

          {/* Tabs */}
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            className="mb-8"
          />

          {/* FAQ Content */}
          {activeSection && (
            <Accordion
              items={activeSection.items.map((item) => ({
                title: item.question,
                content: (
                  <p className="text-body-md text-on-surface-variant">
                    {item.answer}
                  </p>
                ),
              }))}
            />
          )}

          {/* Contact */}
          <div className="glass rounded-xl p-8 mt-12 text-center">
            <HelpCircle className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h2 className="font-display font-semibold text-xl text-on-surface mb-4">
              Still have questions?
            </h2>
            <p className="text-body-md text-on-surface-variant mb-6">
              Our support team is here to help 24/7.
            </p>
            <a href="/contact" className="btn-primary">
              Contact Support
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
