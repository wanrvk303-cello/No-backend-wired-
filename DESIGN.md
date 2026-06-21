---
name: Atmospheric Glass
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#4a4455'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#7b7487'
  outline-variant: '#ccc3d8'
  surface-tint: '#732ee4'
  primary: '#630ed4'
  on-primary: '#ffffff'
  primary-container: '#7c3aed'
  on-primary-container: '#ede0ff'
  inverse-primary: '#d2bbff'
  secondary: '#006591'
  on-secondary: '#ffffff'
  secondary-container: '#39b8fd'
  on-secondary-container: '#004666'
  tertiary: '#7d3d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#a15100'
  on-tertiary-container: '#ffe0cd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eaddff'
  primary-fixed-dim: '#d2bbff'
  on-primary-fixed: '#25005a'
  on-primary-fixed-variant: '#5a00c6'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb784'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#713700'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
  glass-fill: rgba(255, 255, 255, 0.4)
  glass-border: rgba(255, 255, 255, 0.3)
  scrim-overlay: rgba(15, 23, 42, 0.05)
  vibrant-violet: '#7C3AED'
  horizon-blue: '#0EA5E9'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
  title-md:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style
The design system is centered on the concept of "Atmospheric Travel"—evoking the feeling of looking through a cabin window at 30,000 feet. The brand personality is ethereal, premium, and effortless. It targets modern travelers who value clarity and a frictionless booking experience.

The visual style is a refined **Glassmorphism**. It utilizes multi-layered transparency, high-quality backdrop blurs, and luminous accents to create a sense of depth and lightness. By moving away from heavy, solid blocks of color, the interface feels airy and "weightless," reducing the cognitive load often associated with complex travel itineraries.

## Colors
The palette intentionally avoids traditional deep blues to differentiate from industry incumbents. The primary engine of the design is **Electric Violet** (#7C3AED), used for critical calls to action and progress indicators. **Horizon Blue** (#0EA5E9) serves as a secondary accent for flight paths and status updates.

The "surface" is not a solid color but a composition of white and near-white neutrals used at varying opacities. Backgrounds should use a soft gradient from white to a very light gray (#F1F5F9) to provide enough contrast for the white glass panels to "pop." Text is rendered in deep charcoals rather than pure black to maintain the sophisticated, soft aesthetic.

## Typography
This design system utilizes a dual-font approach. **Geist** is used for headlines and labels to provide a technical, modern edge that reflects aviation precision. **Inter** is used for body copy and long-form data (like flight details) for maximum legibility and its neutral, systematic feel.

For mobile layouts, headline sizes scale down aggressively to ensure that flight search results and destination titles remain visible above the fold. Display styles use tight letter spacing to emphasize the "engineered" feel of the Geist typeface.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a maximum container width of 1280px to maintain readability on wide monitors. A 12-column system is used for desktop, transitioning to 8 columns for tablet and 4 columns for mobile.

Spacing is generous, following an 8px rhythmic scale. To reinforce the "airy" brand pillar, vertical section margins are larger than standard (often 80px or 120px) to allow the glass elements to "breathe" against the background. In search result lists, cards use a 16px vertical gap to ensure each "flight slice" feels distinct.

## Elevation & Depth
Depth is conveyed through **Glassmorphism** and soft environmental shadows. 

1.  **Base Layer:** Soft light gray/white gradient.
2.  **Surface Layer (Glass):** `backdrop-filter: blur(10px)`, `background: rgba(255, 255, 255, 0.4)`, and a `1px solid rgba(255, 255, 255, 0.3)` border.
3.  **Raised Layer (Active Cards):** Same glass properties but with an increased white opacity (`rgba(255, 255, 255, 0.6)`) and a diffused shadow: `0 20px 40px rgba(0, 0, 0, 0.04)`.

Avoid dark shadows. Shadows should feel like "ambient occlusion" rather than a direct light source, keeping the UI light and integrated with the background.

## Shapes
A **Rounded** (0.5rem) language is the standard for this design system. This provides a friendly, modern silhouette that isn't as "bubbly" as a pill-shape, maintaining a professional travel-tech aesthetic. 

- Search inputs and primary action buttons use `rounded-lg` (1rem).
- Large flight itinerary cards use `rounded-xl` (1.5rem).
- Status tags and icons use `rounded-md` (0.5rem).

## Components

### Buttons
- **Primary:** Solid gradient from Electric Violet to a slightly lighter violet. White text. No glass effect to ensure it remains the highest priority element.
- **Secondary (Glass):** Translucent white background with blur and a 1px white border. Violet text.
- **Ghost:** Transparent background, visible only on hover with a subtle glass fill.

### Cards (Glass Cards)
Cards are the primary container. They must always feature the 10px backdrop blur. For flight results, cards should be divided by subtle 1px horizontal lines (`rgba(255,255,255,0.2)`) to separate departure and return legs.

### Form Inputs
Inputs use a "Submerged" look: a slightly darker translucent background than the card they sit on (`rgba(0,0,0,0.02)`), with a 1px border that glows (becomes Primary Violet) when focused.

### Chips & Tags
Used for "Non-stop," "Eco-friendly," or "Fastest" labels. These should be semi-transparent with a tint of the secondary color (Horizon Blue) to distinguish them from primary actions.

### Flight Progress Tracker
A custom component featuring a thin Horizon Blue line with Geist-font labels, using small luminous dots to represent layovers. The current segment of the flight is highlighted with a soft outer glow.