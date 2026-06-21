export interface Flight {
  id: string;
  airline_code: string;
  airline_name: string;
  flight_number: string;
  origin_airport: string;
  destination_airport: string;
  departure_time: string;
  arrival_time: string;
  duration_minutes: number;
  stops: number;
  aircraft_type: string;
  cabin_class: CabinClass;
  price_cents: number;
  currency: string;
  seats_available: number;
  baggage_allowance: string;
  amenities: string[];
  status: FlightStatus;
}

export interface Booking {
  id: string;
  user_id: string | null;
  booking_ref: string;
  trip_type: TripType;
  status: BookingStatus;
  total_cents: number;
  currency: string;
  stripe_session_id: string | null;
  passenger_count: number;
  contact_email: string;
  contact_phone: string | null;
  special_requests: string | null;
  created_at: string;
  updated_at: string;
}

export interface BookingFlight {
  id: string;
  booking_id: string;
  flight_id: string;
  segment_order: number;
  cabin_class: CabinClass;
  seat_number: string | null;
  price_cents: number;
  passenger_name: string;
  passenger_dob: string;
  passport_number: string | null;
  nationality: string | null;
  status: "active" | "cancelled";
  created_at: string;
  flight?: Flight;
}

export interface BookingAddon {
  id: string;
  booking_flight_id: string;
  addon_type: AddonType;
  label: string;
  price_cents: number;
  quantity: number;
  created_at: string;
}

export interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Traveler {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  passport_number: string | null;
  nationality: string | null;
  gender: "male" | "female" | "other" | null;
  is_default: boolean;
  created_at: string;
}

export type CabinClass = "economy" | "premium_economy" | "business" | "first";
export type TripType = "one_way" | "round_trip" | "multi_city";
export type FlightStatus = "active" | "cancelled" | "delayed";
export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";
export type AddonType = "extra_baggage" | "priority_boarding" | "meal" | "seat_upgrade" | "insurance";

export interface SearchFilters {
  origin: string;
  destination: string;
  departure_date: string;
  return_date?: string;
  passengers: number;
  cabin_class: CabinClass;
}

export interface FlightSearchParams {
  origin: string;
  destination: string;
  departure_date: string;
  return_date?: string;
  passengers: number;
  cabin_class: CabinClass;
}

export interface PassengerInfo {
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  passport_number: string;
  date_of_birth: string;
  nationality: string;
}

export interface PaymentInfo {
  card_number: string;
  expiry_date: string;
  cvv: string;
  cardholder_name: string;
}
