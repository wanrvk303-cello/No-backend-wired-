# Tech Stack

## Frontend

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 15.x |
| UI Library | React | 19.x |
| Component Library | shadcn/ui | latest |
| Styling | Tailwind CSS | 3.4 |
| Fonts | Geist (headlines) + Inter (body) | via next/font |
| State Management | React hooks + React Query (TanStack Query) | 5.x |
| Forms | React Hook Form + Zod | latest |
| Icons | Lucide React | latest |
| Date Handling | date-fns | latest |
| Maps / Seat Layout | Custom SVG components | — |
| PDF Generation | @react-pdf/renderer or jsPDF | latest |

## Design System: Atmospheric Glass

### Color Tokens (Tailwind Config)

```ts
// tailwind.config.ts
colors: {
  // Primary — Electric Violet
  primary: {
    50:  '#FAF5FF',
    100: '#F3E8FF',
    200: '#E9D5FF',
    300: '#D8B4FE',
    400: '#C084FC',
    500: '#A855F7',
    600: '#7C3AED',  // main brand
    700: '#6D28D9',  // hover
    800: '#5B21B6',
    900: '#4C1D95',
  },
  // Secondary — Horizon Blue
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
  // Surfaces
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
  // Text
  on: {
    surface: '#191C1E',
    'surface-variant': '#4A4455',
  },
  // Outline
  outline: {
    DEFAULT: '#7B7487',
    variant: '#CCC3D8',
  },
  // Semantic
  error: {
    DEFAULT: '#BA1A1A',
    container: '#FFDAD6',
  },
}
```

### Typography (Tailwind Config)

```ts
// tailwind.config.ts
fontFamily: {
  display: ['var(--font-geist)', 'sans-serif'],   // Geist — headlines, labels
  body: ['var(--font-inter)', 'sans-serif'],       // Inter — body, long-form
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
```

### Border Radius (Tailwind Config)

```ts
borderRadius: {
  sm: '0.25rem',
  DEFAULT: '0.5rem',
  md: '0.75rem',
  lg: '1rem',
  xl: '1.5rem',
  full: '9999px',
},
```

### Spacing & Layout (Tailwind Config)

```ts
// tailwind.config.ts extend
maxWidth: {
  container: '1280px',
},
gap: {
  gutter: '24px',
},
margin: {
  'mobile': '16px',
  'desktop': '40px',
},
```

### Glassmorphism CSS Utilities

```css
/* globals.css */
@layer utilities {
  .glass {
    backdrop-filter: blur(10px);
    background: rgba(255, 255, 255, 0.4);
    border: 1px solid rgba(255, 255, 255, 0.3);
  }
  .glass-raised {
    backdrop-filter: blur(10px);
    background: rgba(255, 255, 255, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.04);
  }
  .glass-input {
    background: rgba(0, 0, 0, 0.02);
    border: 1px solid rgba(0, 0, 0, 0.08);
  }
  .glass-input:focus {
    border-color: #7C3AED;
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
  }
}
```

## Backend (InsForge)

| Layer | Technology |
|-------|-----------|
| Backend-as-a-Service | InsForge |
| Database | PostgreSQL (managed by InsForge) |
| Auth | InsForge Auth (email/password + Google OAuth) |
| Storage | InsForge Storage (e-tickets, documents) |
| Email | InsForge Email (transactional emails) |
| Payments | Stripe via InsForge Payments |
| Edge Functions | InsForge Functions (booking logic, payment webhooks) |
| Realtime | InsForge Realtime (booking status updates) |

## Development Tools

| Tool | Purpose |
|------|---------|
| TypeScript | Type safety across frontend and backend |
| ESLint | Code linting |
| Prettier | Code formatting |
| Husky | Git hooks |
| Turbopack | Fast dev server (via Next.js) |

## Deployment

| Service | Purpose |
|---------|---------|
| Vercel | Frontend deployment (Next.js) |
| InsForge | Backend hosting (API, DB, Auth, Storage, Email, Functions) |
| Stripe | Payment processing |

## Project Structure

```
flight/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/             # Auth pages (login, register)
│   │   ├── (main)/             # Main app pages
│   │   │   ├── page.tsx        # Homepage / flight search
│   │   │   ├── search/         # Search results
│   │   │   ├── flight/         # Flight detail & booking
│   │   │   ├── booking/        # Booking confirmation & management
│   │   │   └── profile/        # User profile
│   │   └── api/                # API routes (if needed for server-side logic)
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── search/             # Flight search components
│   │   ├── results/            # Search results components
│   │   ├── booking/            # Booking flow components
│   │   ├── layout/             # Layout components (header, footer, nav)
│   │   └── shared/             # Shared/reusable components
│   ├── lib/
│   │   ├── insforge.ts         # InsForge client initialization
│   │   ├── utils.ts            # Utility functions
│   │   └── constants.ts        # App constants (airports, airlines)
│   ├── hooks/                  # Custom React hooks
│   ├── types/                  # TypeScript type definitions
│   └── validators/             # Zod validation schemas
├── public/                     # Static assets
├── .env.local                  # Environment variables (InsForge URL, keys, Stripe)
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json
```

## Key Dependencies

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@insforge/sdk": "latest",
    "@tanstack/react-query": "^5.0.0",
    "react-hook-form": "^7.0.0",
    "@hookform/resolvers": "^3.0.0",
    "zod": "^3.23.0",
    "lucide-react": "latest",
    "date-fns": "^3.0.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "eslint": "^9.0.0",
    "prettier": "^3.0.0"
  }
}
```
