"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Mail, Lock, ArrowLeft, Plane } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: Integrate with InsForge Auth
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    setIsLoading(false);
  };

  return (
    <>
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          <div className="glass-raised rounded-2xl p-8">
            {/* Back Link */}
            <Link
              href="/login"
              className="inline-flex items-center gap-1 text-sm text-on-surface-variant hover:text-primary-600 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to login
            </Link>

            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-4">
                <Plane className="w-6 h-6 text-primary-600" />
              </div>
              <h1 className="text-headline-lg font-display font-semibold text-on-surface mb-2">
                Reset your password
              </h1>
              <p className="text-body-md text-on-surface-variant">
                Enter your email and we&apos;ll send you a reset link
              </p>
            </div>

            {isSubmitted ? (
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="font-display font-semibold text-lg text-on-surface mb-2">
                  Check your email
                </h2>
                <p className="text-body-md text-on-surface-variant mb-6">
                  We&apos;ve sent a password reset link to{" "}
                  <span className="font-medium">{email}</span>
                </p>
                <Link href="/login" className="btn-primary">
                  Back to Login
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="glass-input w-full pl-10"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary w-full"
                >
                  {isLoading ? "Sending..." : "Send Reset Link"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
