"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import { User } from "lucide-react";

interface PassengerFormProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: UseFormRegister<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors: FieldErrors<any>;
  index?: number;
}

function errorMessage(error: unknown): string | undefined {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message);
  }
  return undefined;
}

export function PassengerForm({ register, errors, index = 0 }: PassengerFormProps) {
  const prefix = index > 0 ? `passengers.${index}.` : "";

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <User className="w-5 h-5 text-primary-600" />
        <h2 className="font-display font-semibold text-lg text-on-surface">
          Passenger Details
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* First Name */}
        <div>
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            First Name
          </label>
          <input
            {...register(`${prefix}first_name`)}
            placeholder="e.g. Julian"
            className="glass-input w-full"
          />
          {errorMessage(errors.first_name) && (
            <p className="text-error text-xs mt-1">{errorMessage(errors.first_name)}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            Last Name
          </label>
          <input
            {...register(`${prefix}last_name`)}
            placeholder="e.g. Sterling"
            className="glass-input w-full"
          />
          {errorMessage(errors.last_name) && (
            <p className="text-error text-xs mt-1">{errorMessage(errors.last_name)}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            Email Address
          </label>
          <input
            {...register(`${prefix}email`)}
            type="email"
            placeholder="julian.sterling@example.com"
            className="glass-input w-full"
          />
          {errorMessage(errors.email) && (
            <p className="text-error text-xs mt-1">{errorMessage(errors.email)}</p>
          )}
        </div>

        {/* Passport Number */}
        <div>
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            Passport Number
          </label>
          <input
            {...register(`${prefix}passport_number`)}
            placeholder="X12345678"
            className="glass-input w-full"
          />
          {errorMessage(errors.passport_number) && (
            <p className="text-error text-xs mt-1">{errorMessage(errors.passport_number)}</p>
          )}
        </div>

        {/* Date of Birth */}
        <div className="md:col-span-2">
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            Date of Birth
          </label>
          <div className="grid grid-cols-3 gap-3">
            <input
              {...register(`${prefix}date_of_birth`)}
              type="date"
              className="glass-input w-full"
            />
          </div>
          {errorMessage(errors.date_of_birth) && (
            <p className="text-error text-xs mt-1">{errorMessage(errors.date_of_birth)}</p>
          )}
        </div>

        {/* Nationality */}
        <div className="md:col-span-2">
          <label className="block text-xs font-display font-semibold text-on-surface-variant uppercase tracking-wider mb-2">
            Nationality
          </label>
          <input
            {...register(`${prefix}nationality`)}
            placeholder="e.g. United Kingdom"
            className="glass-input w-full"
          />
          {errorMessage(errors.nationality) && (
            <p className="text-error text-xs mt-1">{errorMessage(errors.nationality)}</p>
          )}
        </div>
      </div>
    </div>
  );
}
