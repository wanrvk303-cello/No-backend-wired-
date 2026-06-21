# Rules

## Code Style & Conventions

### TypeScript
- Use TypeScript for all files — no `.js` files
- Use `type` imports: `import type { ... } from '...'`
- Prefer interfaces over types for object shapes
- Use strict mode (`strict: true` in tsconfig)

### React / Next.js
- Use functional components exclusively — no class components
- Use App Router (`src/app/`) — no Pages Router
- Server Components by default; add `'use client'` only when needed (interactivity, hooks)
- Use React Server Components for data fetching where possible
- Colocate related files (page, layout, loading, error, not-found)

### Styling — Atmospheric Glass Design System
- Use Tailwind CSS utility classes — no inline styles
- Use `cn()` helper from `@/lib/utils` for conditional classes
- Follow shadcn/ui component patterns for custom components
- Use the Atmospheric Glass color tokens (primary-600, secondary, surface, on-surface)
- All cards use `.glass` or `.glass-raised` — never plain white backgrounds
- All form inputs use `.glass-input` — submerged translucent look with violet focus glow
- Buttons use `.btn-primary` (violet gradient), `.btn-secondary` (glass), or `.btn-ghost`
- Status tags use `.chip` (Horizon Blue) or `.chip-primary` (Violet)
- Background: always `linear-gradient(180deg, #FFFFFF 0%, #F1F5F9 100%)` — never solid colors
- Shadows: only use `shadow-glass` (diffused, ambient) — never dark/heavy shadows
- Border radius: `rounded-lg` for inputs/buttons, `rounded-xl` for cards, `rounded-md` for chips

### Component Structure
- One component per file, named export
- File naming: `PascalCase.tsx` for components
- Folder naming: `kebab-case` for directories
- Co-locate component styles, tests, and types

### InsForge SDK
- Always use `{ data, error }` destructuring from SDK calls
- Use React Query for all data fetching and caching
- Use `insforge.database.from('table')` for queries
- Use `insert([{...}])` array format for inserts
- Use RLS for all table access control — never expose raw admin queries from client
- Use `createAdminClient` only in Edge Functions for privileged operations

### Forms
- Use React Hook Form for all forms
- Validate with Zod schemas
- Show inline validation errors below each field
- Disable submit button while submitting

### State Management
- Server state: React Query (TanStack Query)
- UI state: React useState/useReducer
- Form state: React Hook Form
- Avoid prop drilling — use context sparingly

### File Organization
- Keep files under 300 lines — split if larger
- One component per file
- Place utility functions in `src/lib/utils.ts`
- Place constants in `src/lib/constants.ts`
- Place types in `src/types/`
- Place validators in `src/validators/`

## Git Conventions

### Commit Messages
- Format: `<type>(<scope>): <description>`
- Types: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`
- Example: `feat(search): add flight filter sidebar`

### Branches
- `main` — production-ready code
- `develop` — integration branch
- `feat/<name>` — feature branches
- `fix/<name>` — bug fix branches

## Testing

- Write unit tests for utility functions
- Write integration tests for booking flow
- Use React Testing Library for component tests
- Test accessibility with screen reader queries
- Minimum 80% coverage for business logic

## Performance

- Lazy load below-the-fold components
- Use Next.js Image for all images
- Implement skeleton loading states
- Cache search results for 5 minutes (React Query staleTime)
- Debounce search input (300ms)

## Security

- Never expose API keys or secrets in client code
- Use environment variables for all secrets
- Validate all user input on both client and server
- Use RLS for all database access
- Sanitize user inputs before display
- Use HTTPS everywhere

## Accessibility

- All interactive elements must be keyboard accessible
- Use semantic HTML elements (button, nav, main, etc.)
- Add aria-labels where visual context is insufficient
- Ensure color contrast meets WCAG 2.1 AA (4.5:1 ratio)
- Add alt text for all meaningful images
- Use focus-visible outlines for keyboard navigation

## Documentation

- Write JSDoc comments for all public functions
- Document component props with TypeScript interfaces
- Keep this README and spec files up to date
- Document API contracts for Edge Functions

## Atmospheric Glass Component Rules

### Buttons
- **Primary:** Solid violet gradient (`from-primary-600 to-primary-500`), white text, `rounded-lg`. No glass effect — highest priority element.
- **Secondary (Glass):** Translucent white bg with blur, 1px white border, violet text. Use for secondary actions.
- **Ghost:** Transparent bg, glass fill only on hover. Use for tertiary/inline actions.

### Cards (Glass Cards)
- Always use `backdrop-blur-[10px]` and `bg-white/40` with `border-white/30`
- Flight result cards: divide departure/return legs with subtle 1px lines
- Use `rounded-xl` for all card containers
- Use `shadow-glass` for raised/active states

### Form Inputs
- Submerged look: `bg-black/[0.02]` background, 1px border
- Focus state: border becomes `primary-600` with `ring-3 ring-primary-600/10`
- Never use plain white or gray input backgrounds

### Chips & Tags
- Semi-transparent with Horizon Blue tint for status labels
- Use `rounded-md` for all chips
- Tags: "Non-stop", "Eco-friendly", "Fastest", "TOP RATED"

### Flight Progress Tracker
- Thin Horizon Blue line (`secondary-500`)
- Geist-font labels for departure/arrival times
- Small luminous dots for layovers
- Active segment: soft outer glow effect

### Layout
- Section margins: 80-120px vertical for "airy" feel
- Card gaps in flight lists: 16px vertical
- Container max-width: 1280px, centered
- Grid: 12-col desktop → 8-col tablet → 4-col mobile
