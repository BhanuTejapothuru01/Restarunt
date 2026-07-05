---
name: Vasam Vantalu
colors:
  surface: '#fff8f6'
  surface-dim: '#efd4d0'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ee'
  surface-container: '#ffe9e6'
  surface-container-high: '#fee2dd'
  surface-container-highest: '#f8dcd8'
  on-surface: '#261816'
  on-surface-variant: '#5a403c'
  inverse-surface: '#3d2c2a'
  inverse-on-surface: '#ffedea'
  outline: '#8e706b'
  outline-variant: '#e3beb8'
  surface-tint: '#b52619'
  primary: '#610000'
  on-primary: '#ffffff'
  primary-container: '#8b0000'
  on-primary-container: '#ff907f'
  inverse-primary: '#ffb4a8'
  secondary: '#7b5900'
  on-secondary: '#ffffff'
  secondary-container: '#fcca66'
  on-secondary-container: '#755400'
  tertiary: '#382828'
  on-tertiary: '#ffffff'
  tertiary-container: '#503e3e'
  on-tertiary-container: '#c2a9a9'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410000'
  on-primary-fixed-variant: '#920703'
  secondary-fixed: '#ffdea4'
  secondary-fixed-dim: '#f0bf5c'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4200'
  tertiary-fixed: '#f7dcdc'
  tertiary-fixed-dim: '#dac1c0'
  on-tertiary-fixed: '#261818'
  on-tertiary-fixed-variant: '#554242'
  background: '#fff8f6'
  on-background: '#261816'
  surface-variant: '#f8dcd8'
typography:
  display-lg:
    fontFamily: ebGaramond
    fontSize: 56px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: ebGaramond
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: ebGaramond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  headline-md:
    fontFamily: ebGaramond
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: plusJakartaSans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: plusJakartaSans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: plusJakartaSans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  caption:
    fontFamily: plusJakartaSans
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
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style
The design system for this brand is rooted in "Heritage Modernity." It targets a premium demographic seeking authentic, high-quality Indian culinary experiences through a seamless digital interface. The emotional response is one of warmth, appetite, and sophisticated tradition.

The aesthetic blends **Modern Minimalism** with **Glassmorphism**. High-end editorial layouts are punctuated by tactile details, such as subtle spice textures and gold-accented mandalas. The interface uses generous whitespace (cream-space) to allow food photography to remain the focal point, while glass-like overlays provide a sense of depth and contemporary elegance.

## Colors
The palette is inspired by the rich spices and materials of Indian heritage.

- **Primary (Deep Saffron Red):** Used for critical actions, brand identity, and price points. It evokes appetite and passion.
- **Secondary (Burnished Gold):** Used for accents, iconography, and premium signifiers. It represents quality and tradition.
- **Background (Cream):** A warm, soft alternative to pure white that reduces eye strain and feels more organic and "parchment-like."
- **Tertiary (Charcoal Brown):** Used for primary text to ensure high readability without the harshness of pure black.

Apply subtle radial gradients using a mix of the Cream background and a slightly lighter tint to create a "glow" effect behind featured products.

## Typography
This design system employs a high-contrast typographic pairing to balance heritage and usability.

- **Headlines (EB Garamond):** A classical serif that brings an editorial, premium feel. It should be used for product names, section titles, and storytelling elements. Use "Medium" weights for better legibility on digital screens.
- **Body & UI (Plus Jakarta Sans):** A friendly, modern sans-serif that ensures high readability for menus, descriptions, and checkout flows. The slight roundness of the font complements the rounded UI elements.

## Layout & Spacing
The layout follows a **Fixed Grid** philosophy on desktop and a **Fluid** model on mobile. 

- **Desktop:** 12-column grid with a 1280px max-width. Use generous 80px (xl) vertical padding between homepage sections to maintain a premium, unhurried feel.
- **Mobile:** Single-column layout with 16px side margins. Horizontal scrolling "shelves" should be used for category browsing to keep the vertical scroll length manageable.
- **Spacing Rhythm:** Use increments of 8px. Use larger gaps (md/lg) between disparate content types (e.g., image and text) and smaller gaps (xs/sm) for related items (e.g., title and price).

## Elevation & Depth
Depth is achieved through a combination of **Glassmorphism** and soft **Ambient Shadows**.

- **Surfaces:** Main content cards use a flat White surface with a subtle 1px border in a light gold tint (#C89B3C at 10% opacity).
- **Overlays:** Navigation bars and modal backgrounds use backdrop-blur (12px to 20px) with a semi-transparent White or Cream fill (60-80% opacity).
- **Shadows:** Use extremely soft, low-opacity shadows for interactive elements. The shadow color should be a tinted Charcoal Brown rather than pure black to keep the "warm" vibe.
- **Floating Elements:** Icons or badges (e.g., "Bestseller") should appear to float slightly above the surface using a medium-diffused shadow.

## Shapes
The shape language is highly organic and approachable. 

- **Cards:** Use `rounded-xl` (1.5rem / 24px) for all product and content cards to create a modern, high-end feel.
- **Buttons:** Primary buttons use a fully rounded "pill" shape to contrast against the more structured grid.
- **Visual Flourishes:** Incorporate circular mandala patterns as background watermarks or as decorative borders for circular image masks.

## Components
- **Buttons:** Primary buttons are Dark Red with Gold text. Hover states should transition to a slightly lighter red with a Gold glow. Secondary buttons use a Gold outline with a Cream background.
- **Cards:** Product cards feature a full-bleed food image at the top with a 24px bottom-radius. The content area below uses the "Surface" white. Price points are highlighted in the Primary Dark Red.
- **Chips/Badges:** Use Gold backgrounds with Dark Brown text for labels like "Spicy," "Vegan," or "Chef's Special." These should have a pill-shape and `label-md` typography.
- **Input Fields:** Minimalist design with a bottom-border only in light Gold. On focus, the border thickens and turns Primary Red.
- **Lists:** Ingredient or menu lists should use custom Gold mandala bullets instead of standard dots.
- **Glass Overlays:** For "Quick Add" or "Cart" drawers, use a heavy backdrop blur with a 70% Cream tint to maintain the brand's warmth even in functional layers.