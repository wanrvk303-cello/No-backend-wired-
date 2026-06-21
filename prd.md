# Product Requirements Document (PRD)

## SkyBook — Flight Booking Platform

### Brand Identity: Atmospheric Glass

The design system is centered on **"Atmospheric Travel"** — evoking the feeling of looking through a cabin window at 30,000 feet. The brand personality is ethereal, premium, and effortless.

**Visual Style:** Refined **Glassmorphism** — multi-layered transparency, backdrop blurs, and luminous accents creating depth and lightness. The interface feels airy and "weightless," reducing cognitive load.

**Primary Color:** Electric Violet (`#7C3AED`) — used for CTAs and progress indicators
**Secondary Color:** Horizon Blue (`#0EA5E9`) — used for flight paths and status updates
**Background:** Soft gradient from white to light gray (`#F1F5F9`)
**Fonts:** Geist (headlines/labels) + Inter (body copy)

### 1. Overview

SkyBook is a flight booking web application similar to Booking.com's flight booking feature. Users can search for flights, compare options, view details, and complete bookings with secure payment processing.

### 2. Goals

- Provide a fast, intuitive flight search and booking experience
- Support one-way, round-trip, and multi-city flight searches
- Display real-time flight results with filtering and sorting
- Enable secure payment processing via Stripe
- Send booking confirmations via email
- Allow users to manage their bookings (view, cancel)

### 3. User Roles

| Role | Description |
|------|-------------|
| **Guest** | Can search flights and view results without signing in |
| **User** | Registered user who can book flights, view booking history, and manage profile |
| **Admin** | Can manage flight inventory, view all bookings, and access analytics |

### 4. Core Features

#### 4.1 Flight Search

- Search by origin, destination, departure date, return date (optional), passengers, class
- Support one-way, round-trip, and multi-city trip types
- Airport autocomplete with IATA code lookup
- Date picker with flexible date search

#### 4.2 Flight Results

- List view with flight cards showing airline, times, duration, stops, price
- Sort by: price, duration, departure time, arrival time
- Filter by: airline, stops (direct/1-stop/2+), departure time range, price range, cabin class
- fare breakdown preview on hover/click

#### 4.3 Flight Details & Booking

- Detailed flight info (aircraft type, baggage allowance, seat pitch, in-flight amenities)
- Passenger info form (name, DOB, passport, nationality, contact details)
- Seat selection (optional — maps to aircraft seat layout)
- Ancillary add-ons (extra baggage, priority boarding, meal selection)
- Price summary with line-item breakdown

#### 4.4 Payment

- Secure checkout via Stripe Checkout
- Support credit/debit cards
- Currency display based on user locale
- Payment confirmation and receipt

#### 4.5 Booking Management

- View upcoming and past bookings
- Download booking confirmation / e-ticket as PDF
- Cancel booking (subject to airline cancellation policy)
- Modify booking (date change, name correction) — if airline allows

#### 4.6 Authentication & Profile

- Email/password registration and login
- OAuth login (Google)
- Profile management (name, email, phone, saved travelers)
- Saved traveler profiles for quick booking

#### 4.7 Notifications

- Booking confirmation email (via InsForge Email)
- Booking status update emails
- Cancellation confirmation email

### 5. Non-Functional Requirements

| Requirement | Target |
|-------------|--------|
| Page load (search results) | < 2s |
| Uptime | 99.9% |
| Mobile responsive | Yes — mobile-first design |
| Accessibility | WCAG 2.1 AA |
| SEO | Server-side rendered search pages |

### 6. Success Metrics

- Flight search → booking conversion rate ≥ 3%
- Average booking completion time < 5 minutes
- User satisfaction (NPS) ≥ 50
- Page load time < 2s for search results

### 7. Out of Scope (v1)

- Hotel and car rental bundling
- Loyalty / rewards program
- Travel insurance integration
- Multi-language support (English only for v1)
- Multi-currency support (USD for v1)
