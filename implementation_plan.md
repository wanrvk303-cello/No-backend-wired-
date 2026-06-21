# Implementation Plan

## Phase 0: Design System Setup (Day 1)

### 0.1 Tailwind Configuration
- [ ] Configure Tailwind with Atmospheric Glass color tokens (primary, secondary, surface, on-surface, outline, error)
- [ ] Add Geist + Inter font families via `next/font`
- [ ] Add custom font size tokens (display-lg, headline-lg, title-md, body-lg, body-md, label-md, caption)
- [ ] Add border radius tokens (sm, DEFAULT, md, lg, xl, full)
- [ ] Add max-width container (1280px) and spacing tokens
- [ ] Add backdrop blur and shadow tokens for glass effects

### 0.2 Global CSS
- [ ] Set up `globals.css` with base layer (body bg gradient, font)
- [ ] Add `.glass` utility class (backdrop-blur, white/40 bg, white/30 border)
- [ ] Add `.glass-raised` utility class (white/60 bg, diffused shadow)
- [ ] Add `.glass-input` utility class (dark translucent bg, violet focus glow)
- [ ] Add `.btn-primary` (violet gradient), `.btn-secondary` (glass), `.btn-ghost` variants
- [ ] Add `.chip` and `.chip-primary` for status tags

### 0.3 Typography Setup
- [ ] Install Geist font via `next/font/geist`
- [ ] Install Inter font via `next/font/inter`
- [ ] Apply font CSS variables in root layout
- [ ] Verify type scale renders correctly across breakpoints

### 0.4 Component Primitives
- [ ] Install shadcn/ui components: button, card, input, label, select, tabs, badge, avatar, dialog, separator, sheet, toast, dropdown-menu, skeleton, popover, command, form, radio-group
- [ ] Customize shadcn theme to match Atmospheric Glass tokens
- [ ] Create glass-specific component variants

---

## Phase 1: Foundation (Week 1-2)

### 1.1 Project Setup
- [ ] Initialize Next.js 15 project with App Router and TypeScript
- [ ] Install and configure shadcn/ui components
- [ ] Set up Tailwind CSS with Atmospheric Glass theme
- [ ] Install @insforge/sdk and configure environment variables
- [ ] Set up ESLint, Prettier, and Husky
- [ ] Create project directory structure

### 1.2 InsForge Backend Setup
- [ ] Create InsForge project via CLI
- [ ] Run SQL migrations for core schema (profiles, travelers, flights, bookings, booking_flights, booking_addons)
- [ ] Configure RLS policies for all tables
- [ ] Set up Google OAuth provider in InsForge dashboard
- [ ] Configure InsForge Email (sender domain)
- [ ] Set up Stripe keys via InsForge CLI payments

### 1.3 Layout & Navigation
- [ ] Build responsive Header component (logo, nav, auth buttons)
- [ ] Build Footer component
- [ ] Create root layout with header/footer
- [ ] Set up route groups: (auth), (main)

---

## Phase 2: Authentication (Week 2-3)

### 2.1 Auth Pages
- [ ] Register page with email/password form
- [ ] Login page with email/password form
- [ ] Google OAuth login button
- [ ] Password reset flow
- [ ] Auth middleware (protected routes)

### 2.2 Profile Management
- [ ] Profile page (view/edit name, phone)
- [ ] Saved travelers CRUD
- [ ] Default traveler selection

---

## Phase 3: Flight Search & Results (Week 3-5)

### 3.1 Homepage / Search Widget
- [ ] Flight search form component:
  - Trip type toggle (one-way / round-trip / multi-city)
  - Origin airport autocomplete (with IATA codes)
  - Destination airport autocomplete
  - Date picker (departure + return)
  - Passenger count selector
  - Cabin class selector
  - Search button

### 3.2 Search Results Page
- [ ] Results list layout with flight cards
- [ ] Flight card component (airline, times, duration, stops, price)
- [ ] Sort bar (price, duration, departure, arrival)
- [ ] Filter sidebar:
  - Airline filter (checkbox)
  - Stops filter (direct, 1-stop, 2+)
  - Departure time range slider
  - Price range slider
  - Cabin class filter
- [ ] Empty state (no results)
- [ ] Loading skeleton states
- [ ] Pagination or infinite scroll

### 3.3 Flight Detail Page
- [ ] Flight detail layout (route map, times, airline info)
- [ ] Fare breakdown section
- [ ] Baggage allowance display
- [ ] In-flight amenities display
- [ ] "Select this flight" CTA

---

## Phase 4: Booking Flow (Week 5-7)

### 4.1 Booking Form
- [ ] Multi-step booking form:
  - Step 1: Passenger information (name, DOB, passport, nationality)
  - Step 2: Contact details (email, phone)
  - Step 3: Add-ons selection (extra baggage, meals, seat upgrade)
  - Step 4: Review & confirm
- [ ] Saved traveler quick-fill
- [ ] Form validation with Zod schemas

### 4.2 Payment
- [ ] Create-booking edge function (InsForge Functions)
- [ ] Stripe Checkout session creation
- [ ] Payment webhook handler edge function
- [ ] Booking confirmation redirect page

### 4.3 Booking Confirmation
- [ ] Confirmation page with booking reference
- [ ] Booking summary (flight details, passenger names, total)
- [ ] Download e-ticket PDF
- [ ] Confirmation email trigger

---

## Phase 5: Booking Management (Week 7-8)

### 5.1 Bookings List
- [ ] Upcoming bookings tab
- [ ] Past bookings tab
- [ ] Booking card with status badge
- [ ] Cancel booking flow (with confirmation dialog)

### 5.2 Booking Detail
- [ ] Full booking detail page
- [ ] Flight segment details
- [ ] Passenger details
- [ ] Add-on details
- [ ] Cancel button (with policy check)

---

## Phase 6: Seed Data & Polish (Week 8-9)

### 6.1 Seed Data
- [ ] Create InsForge Function to seed 50+ flights across popular routes
- [ ] Seed airports data (top 100 airports with IATA codes)
- [ ] Seed sample airline data

### 6.2 UI Polish
- [ ] Loading states for all async operations
- [ ] Error boundaries and error pages (404, 500)
- [ ] Toast notifications for actions
- [ ] Responsive testing across breakpoints
- [ ] Accessibility audit (keyboard nav, screen reader, contrast)

### 6.3 Performance
- [ ] Next.js Image optimization for airline logos
- [ ] React Query caching strategy
- [ ] Search results pagination
- [ ] Bundle analysis and optimization

---

## Phase 7: Deployment (Week 9-10)

### 7.1 Deployment
- [ ] Deploy InsForge project to production
- [ ] Deploy Next.js to Vercel
- [ ] Configure custom domain
- [ ] Set up Vercel environment variables
- [ ] Configure Stripe webhooks for production

### 7.2 Post-Launch
- [ ] Monitor error rates and performance
- [ ] Gather user feedback
- [ ] Plan v1.1 features (multi-currency, flight alerts, etc.)
