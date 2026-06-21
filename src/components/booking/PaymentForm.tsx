"use client";

import { useState } from "react";
import { UseFormRegister, FieldErrors } from "react-hook-form";
import { CreditCard, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaymentFormProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: UseFormRegister<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors: FieldErrors<any>;
}

function errorMessage(error: unknown): string | undefined {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message);
  }
  return undefined;
}

export function PaymentForm({ register, errors }: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState<"card" | "wallet">("card");

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <CreditCard className="w-5 h-5 text-primary-600" />
        <h2 className="font-display font-semibold text-lg text-on-surface">
          Payment Method
        </h2>
      </div>

      {/* Payment Method Toggle */}
      <div className="flex gap-3 mb-6">
        <button
          type="button"
          onClick={() => setPaymentMethod("card")}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-display font-medium text-sm transition-all",
            paymentMethod === "card"
              ? "bg-primary-600 text-white"
              : "glass text-on-surface hover:bg-white/60"
          )}
        >
          <CreditCard className="w-4 h-4" />
          Credit Card
        </button>
        <button
          type="button"
          onClick={() => setPaymentMethod("wallet")}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-display font-medium text-sm transition-all",
            paymentMethod === "wallet"
              ? "bg-primary-600 text-white"
              : "glass text-on-surface hover:bg-white/60"
          )}
        >
          <Wallet className="w-4 h-4" />
          Digital Wallet
        </button>
      </div>

      {paymentMethod === "card" ? (
        <div className="space-y-4">
          {/* Card Number */}
          <div>
            <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
              Card Number
            </label>
            <input
              {...register("card_number")}
              placeholder="0000 0000 0000 0000"
              className="glass-input w-full"
            />
            {errorMessage(errors.card_number) && (
              <p className="text-error text-xs mt-1">{errorMessage(errors.card_number)}</p>
            )}
          </div>

          {/* Expiry & CVV */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                Expiry Date
              </label>
              <input
                {...register("expiry_date")}
                placeholder="MM / YY"
                className="glass-input w-full"
              />
              {errorMessage(errors.expiry_date) && (
                <p className="text-error text-xs mt-1">{errorMessage(errors.expiry_date)}</p>
              )}
            </div>
            <div>
              <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
                CVV
              </label>
              <input
                {...register("cvv")}
                type="password"
                placeholder="***"
                className="glass-input w-full"
              />
              {errorMessage(errors.cvv) && (
                <p className="text-error text-xs mt-1">{errorMessage(errors.cvv)}</p>
              )}
            </div>
          </div>

          {/* Cardholder Name */}
          <div>
            <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
              Cardholder Name
            </label>
            <input
              {...register("cardholder_name")}
              placeholder="Full Name as shown on card"
              className="glass-input w-full"
            />
            {errorMessage(errors.cardholder_name) && (
              <p className="text-error text-xs mt-1">{errorMessage(errors.cardholder_name)}</p>
            )}
          </div>
        </div>
      ) : (
        <div className="glass rounded-lg p-8 text-center">
          <Wallet className="w-12 h-12 text-primary-600 mx-auto mb-4" />
          <p className="text-body-md text-on-surface-variant">
            Digital wallet payment will be available soon.
          </p>
        </div>
      )}
    </div>
  );
}
