# Architecture

## Design System: Atmospheric Glass

### Tailwind Configuration

```ts
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
        },
        secondary: {
          DEFAULT: '#0EA5E9',
          50:  '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
        },
        surface: {
          DEFAULT: '#F7F9FB',
          dim: '#D8DADC',
          bright: '#F7F9FB',
          container: {
            lowest: '#FFFFFF',
            low: '#F2F4F6',
            DEFAULT: '#ECEEF0',
            high: '#E6E8EA',
            highest: '#E0E3E5',
          },
        },
        on: {
          surface: '#191C1E',
          'surface-variant': '#4A4455',
        },
        outline: {
          DEFAULT: '#7B7487',
          variant: '#CCC3D8',
        },
        error: {
          DEFAULT: '#BA1A1A',
          container: '#FFDAD6',
        },
      },
      fontFamily: {
        display: ['var(--font-geist)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '1.1', letterSpacing: '-0.04em', fontWeight: '700' }],
        'headline-lg': ['32px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '600' }],
        'headline-lg-mobile': ['24px', { lineHeight: '1.2', fontWeight: '600' }],
        'title-md': ['20px', { lineHeight: '1.4', fontWeight: '500' }],
        'body-lg': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'label-md': ['14px', { lineHeight: '1', letterSpacing: '0.05em', fontWeight: '600' }],
        'caption': ['12px', { lineHeight: '1.4', fontWeight: '400' }],
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        full: '9999px',
      },
      maxWidth: {
        container: '1280px',
      },
      backdropBlur: {
        glass: '10px',
      },
      boxShadow: {
        glass: '0 20px 40px rgba(0, 0, 0, 0.04)',
        'glass-hover': '0 24px 48px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
export default config
```

### Global CSS (globals.css)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-surface text-on-surface font-body;
    background: linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%);
    min-height: 100vh;
  }
}

@layer components {
  .glass {
    @apply backdrop-blur-[10px] bg-white/40 border border-white/30;
  }
  .glass-raised {
    @apply backdrop-blur-[10px] bg-white/60 border border-white/30 shadow-glass;
  }
  .glass-input {
    @apply bg-black/[0.02] border border-black/[0.08] rounded-lg px-4 py-3 text-body-md;
  }
  .glass-input:focus {
    @apply border-primary-600 ring-3 ring-primary-600/10 outline-none;
  }
  .btn-primary {
    @apply bg-gradient-to-r from-primary-600 to-primary-500 text-white font-display font-semibold rounded-lg px-6 py-3 transition-all hover:from-primary-700 hover:to-primary-600;
  }
  .btn-secondary {
    @apply glass text-primary-600 font-display font-semibold rounded-lg px-6 py-3 transition-all hover:bg-white/60;
  }
  .btn-ghost {
    @apply bg-transparent text-on-surface font-display font-semibold rounded-lg px-6 py-3 transition-all hover:bg-white/40;
  }
  .chip {
    @apply inline-flex items-center gap-1 px-3 py-1 rounded-md text-caption font-medium bg-secondary/10 text-secondary-700;
  }
  .chip-primary {
    @apply inline-flex items-center gap-1 px-3 py-1 rounded-md text-caption font-medium bg-primary-100 text-primary-700;
  }
}
```

### Component Specs

| Component | Variant | Styles |
|-----------|---------|--------|
| **Button** | Primary | Solid violet gradient, white text, `rounded-lg` |
| | Secondary (Glass) | Glass blur, violet text, white border |
| | Ghost | Transparent, glass fill on hover |
| **Card** | Default (Glass) | `backdrop-blur(10px)`, `rgba(255,255,255,0.4)`, `rounded-xl` |
| | Raised | Higher opacity `0.6`, diffused shadow |
| **Input** | Submerged | Darker translucent bg `rgba(0,0,0,0.02)`, violet glow on focus |
| **Chip/Tag** | Status | Semi-transparent, Horizon Blue tint |
| **Flight Tracker** | — | Horizon Blue line, Geist labels, luminous dots for layovers |

### Spacing Rules

- **Section margins:** 80-120px vertical (airy feel)
- **Card gaps:** 16px vertical in flight lists
- **Container:** Max-width 1280px, centered
- **Grid:** 12-col desktop → 8-col tablet → 4-col mobile
- **Base scale:** 8px rhythm

---

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                      CLIENT (Browser)                    │
│  ┌───────────────────────────────────────────────────┐  │
│  │              Next.js App (Vercel)                  │  │
│  │  ┌─────────┐  ┌──────────┐  ┌─────────────────┐  │  │
│  │  │  Pages   │  │Components│  │  React Query     │  │  │
│  │  │(App Rtr) │  │(shadcn)  │  │  (Data Fetching) │  │  │
│  │  └────┬─────┘  └────┬─────┘  └────────┬────────┘  │  │
│  │       └──────────────┴────────────────┘            │  │
│  │                        │                            │  │
│  │              ┌─────────▼─────────┐                  │  │
│  │              │  @insforge/sdk    │                  │  │
│  │              │  (Browser Client)  │                  │  │
│  │              └─────────┬─────────┘                  │  │
│  └────────────────────────┼───────────────────────────┘  │
└───────────────────────────┼──────────────────────────────┘
                            │ HTTPS
┌───────────────────────────┼──────────────────────────────┐
│                    InsForge Cloud                         │
│  ┌────────────────────────┼───────────────────────────┐  │
│  │              ┌─────────▼─────────┐                  │  │
│  │              │   InsForge API    │                  │  │
│  │              │   Gateway         │                  │  │
│  │              └──┬───┬───┬───┬───┘                  │  │
│  │                 │   │   │   │                       │  │
│  │    ┌────────┐ ┌─▼─┐┌▼──┐┌▼──┐┌──────────┐         │  │
│  │    │Postgres│ │Auth││Fn ││Mail││ Storage  │         │  │
│  │    │  DB    │ │   ││   ││   ││ (S3)     │         │  │
│  │    └────────┘ └───┘└───┘└───┘└──────────┘         │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │              Edge Functions                       │  │
│  │  ┌──────────────┐  ┌────────────────────────┐    │  │
│  │  │ Booking      │  │ Payment Webhook         │    │  │
│  │  │ Processor    │  │ Handler                 │    │  │
│  │  └──────────────┘  └────────────────────────┘    │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                            │
                    ┌───────▼───────┐
                    │    Stripe     │
                    │  (Payments)   │
                    └───────────────┘
```

## Database Schema

### Core Tables

```sql
-- Users extend InsForge auth.users
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Saved traveler profiles for quick booking
CREATE TABLE public.travelers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  date_of_birth DATE NOT NULL,
  passport_number TEXT,
  nationality TEXT,
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  is_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Flight inventory (sourced from airline APIs / manual entry)
CREATE TABLE public.flights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  airline_code TEXT NOT NULL,
  airline_name TEXT NOT NULL,
  flight_number TEXT NOT NULL,
  origin_airport TEXT NOT NULL,  -- IATA code e.g. 'JFK'
  destination_airport TEXT NOT NULL,
  departure_time TIMESTAMPTZ NOT NULL,
  arrival_time TIMESTAMPTZ NOT NULL,
  duration_minutes INTEGER NOT NULL,
  stops INTEGER DEFAULT 0,
  aircraft_type TEXT,
  cabin_class TEXT NOT NULL CHECK (cabin_class IN ('economy', 'premium_economy', 'business', 'first')),
  price_cents INTEGER NOT NULL,
  currency TEXT DEFAULT 'USD',
  seats_available INTEGER NOT NULL,
  baggage_allowance TEXT,
  amenities JSONB DEFAULT '[]',
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'delayed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for search performance
CREATE INDEX idx_flights_origin ON public.flights(origin_airport);
CREATE INDEX idx_flights_destination ON public.flights(destination_airport);
CREATE INDEX idx_flights_departure ON public.flights(departure_time);
CREATE INDEX idx_flights_search ON public.flights(origin_airport, destination_airport, departure_time, cabin_class, status);

-- Bookings
CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  booking_ref TEXT UNIQUE NOT NULL,  -- e.g. 'SKY-ABC123'
  trip_type TEXT NOT NULL CHECK (trip_type IN ('one_way', 'round_trip', 'multi_city')),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  total_cents INTEGER NOT NULL,
  currency TEXT DEFAULT 'USD',
  stripe_session_id TEXT,
  passenger_count INTEGER NOT NULL,
  contact_email TEXT NOT NULL,
  contact_phone TEXT,
  special_requests TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Individual flight segments within a booking
CREATE TABLE public.booking_flights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID NOT NULL REFERENCES public.bookings(id) ON DELETE CASCADE,
  flight_id UUID NOT NULL REFERENCES public.flights(id),
  segment_order INTEGER NOT NULL DEFAULT 1,
  cabin_class TEXT NOT NULL,
  seat_number TEXT,
  price_cents INTEGER NOT NULL,
  passenger_name TEXT NOT NULL,
  passenger_dob DATE NOT NULL,
  passport_number TEXT,
  nationality TEXT,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ancillary add-ons per booking flight
CREATE TABLE public.booking_addons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_flight_id UUID NOT NULL REFERENCES public.booking_flights(id) ON DELETE CASCADE,
  addon_type TEXT NOT NULL CHECK (addon_type IN ('extra_baggage', 'priority_boarding', 'meal', 'seat_upgrade', 'insurance')),
  label TEXT NOT NULL,
  price_cents INTEGER NOT NULL,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Row Level Security (RLS) Policies

```sql
-- Profiles: users can only read/update their own
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Travelers: users can CRUD their own travelers
ALTER TABLE public.travelers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own travelers"
  ON public.travelers FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own travelers"
  ON public.travelers FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own travelers"
  ON public.travelers FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own travelers"
  ON public.travelers FOR DELETE
  USING (auth.uid() = user_id);

-- Flights: public read, admin write
ALTER TABLE public.flights ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active flights"
  ON public.flights FOR SELECT
  USING (status = 'active');

-- Bookings: users can only view their own
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookings"
  ON public.bookings FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create bookings"
  ON public.bookings FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- Booking Flights: users can view via booking ownership
ALTER TABLE public.booking_flights ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own booking flights"
  ON public.booking_flights FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.bookings
      WHERE bookings.id = booking_flights.booking_id
      AND bookings.user_id = auth.uid()
    )
  );

-- Booking Add-ons: users can view via booking ownership chain
ALTER TABLE public.booking_addons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own booking addons"
  ON public.booking_addons FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.booking_flights bf
      JOIN public.bookings b ON b.id = bf.booking_id
      WHERE bf.id = booking_addons.booking_flight_id
      AND b.user_id = auth.uid()
    )
  );
```

## API Flow

### Flight Search Flow

```
1. User enters search criteria on homepage
2. Next.js page calls insforge.database.from('flights').select()
   with filters: origin, destination, date range, cabin class
3. Results returned → React Query caches for 5 minutes
4. User applies sort/filter → client-side filtering on cached data
5. User clicks flight → navigates to /flight/[id]
```

### Booking Flow

```
1. User selects flight(s) and clicks "Book Now"
2. If not logged in → redirect to login/register
3. /flight/[id] → Passenger info form (React Hook Form + Zod)
4. User fills passenger details, selects add-ons
5. Submit → Edge Function (create-booking):
   a. Validate flight availability
   b. Create booking record (status: pending)
   c. Create booking_flights records
   d. Create Stripe Checkout Session
   e. Return checkout URL
6. User redirected to Stripe Checkout
7. Payment success → Stripe webhook → Edge Function (handle-payment):
   a. Update booking status to confirmed
   b. Send confirmation email via InsForge Email
   c. Update flight seats_available
8. User redirected to /booking/[ref] → confirmation page
```

### Authentication Flow

```
1. Sign Up:
   - insforge.auth.signUp({ email, password })
   - InsForge sends verification email
   - On verify → redirect to /profile

2. Sign In:
   - insforge.auth.signInWithPassword({ email, password })
   - On success → set session, redirect to /

3. OAuth (Google):
   - insforge.auth.signInWithOAuth({ provider: 'google' })
   - Redirect → Google → callback → session created
   - Auto-create profile record on first login
```

## Edge Functions

| Function | Trigger | Purpose |
|----------|---------|---------|
| `create-booking` | HTTP POST | Validate availability, create booking, initiate Stripe checkout |
| `handle-payment` | Stripe webhook | Confirm booking, send email, update seats |
| `cancel-booking` | HTTP POST | Cancel booking, process refund, update seats |
| `send-reminder` | Cron (daily) | Send upcoming trip reminders |
