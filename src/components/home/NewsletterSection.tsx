"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-container mx-auto">
        <div className="glass rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-6 h-6 text-primary-600" />
          </div>

          <h2 className="text-headline-lg font-display font-semibold text-on-surface mb-3">
            Get the best deals first
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-8">
            Join 2M+ travelers who receive exclusive atmospheric deals every week.
          </p>

          {subscribed ? (
            <div className="chip-primary text-sm py-2 px-4">
              Thanks for subscribing!
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="glass-input flex-1"
              />
              <button onClick={handleSubscribe} className="btn-primary whitespace-nowrap">
                Subscribe Now
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
