---
name: Quran Insight
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#424842'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0f0'
  outline: '#737972'
  outline-variant: '#c2c8c0'
  surface-tint: '#4a654f'
  primary: '#4a654f'
  on-primary: '#ffffff'
  primary-container: '#8daa91'
  on-primary-container: '#253f2b'
  inverse-primary: '#b0ceb4'
  secondary: '#5f5e5b'
  on-secondary: '#ffffff'
  secondary-container: '#e5e2dd'
  on-secondary-container: '#656461'
  tertiary: '#615e56'
  on-tertiary: '#ffffff'
  tertiary-container: '#a6a299'
  on-tertiary-container: '#3b3932'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#cceacf'
  primary-fixed-dim: '#b0ceb4'
  on-primary-fixed: '#062010'
  on-primary-fixed-variant: '#334d38'
  secondary-fixed: '#e5e2dd'
  secondary-fixed-dim: '#c9c6c2'
  on-secondary-fixed: '#1c1c19'
  on-secondary-fixed-variant: '#474743'
  tertiary-fixed: '#e7e2d8'
  tertiary-fixed-dim: '#cbc6bc'
  on-tertiary-fixed: '#1d1c16'
  on-tertiary-fixed-variant: '#49473f'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  headline-lg:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Noto Serif
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  arabic-display:
    fontFamily: Amiri
    fontSize: 42px
    fontWeight: '400'
    lineHeight: '1.8'
  arabic-reading:
    fontFamily: Scheherazade New
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '2.0'
  label-sm:
    fontFamily: Manrope
    fontSize: 13px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-padding: 24px
  gutter: 16px
  card-gap: 20px
---

## Brand & Style

The brand personality is anchored in the concept of "Sacred Clarity." It aims to facilitate a meditative state, removing digital clutter to allow the user to focus entirely on the text and its meaning. The target audience includes both daily practitioners seeking a refined reading experience and students of knowledge who value academic precision paired with aesthetic beauty.

The UI style is a blend of **Modern Minimalism** and **Organic Tactility**. It avoids the sterility of typical flat design by introducing warm, paper-like textures and subtle Islamic geometry. The emotional response should be one of immediate serenity—a "digital masjid" that feels quiet, expansive, and premium.

## Colors

This design system utilizes a palette inspired by natural elements—stone, sand, and flora. 

*   **Primary (Sage Green):** Used for active states, primary actions, and tajweed markers. It represents growth and peace.
*   **Secondary (Beige/Cream):** The foundation of the app. It reduces eye strain compared to pure white, mimicking the feel of high-quality manuscript paper.
*   **Surface (White):** Reserved for cards and interactive elements to create a clear "layering" effect against the beige background.
*   **Text (Deep Charcoal):** A high-contrast but "soft" black that ensures maximum readability without the harshness of #000000.

## Typography

The typography system relies on a sophisticated contrast between traditional serif forms and modern sans-serif functionalism.

*   **English Serif (Noto Serif):** Used for surah titles and section headers to evoke the feeling of a classical literary journal.
*   **English Sans (Manrope):** Used for translations, UI labels, and navigation. Its balanced proportions ensure clarity at small sizes.
*   **Arabic Fonts:** For the Mushaf view, **Amiri** or **Scheherazade New** must be used. These fonts are selected for their traditional calligraphic aesthetics and exceptional readability for vowels (harakat). 
*   **Line Height:** Generous line-height (leading) is mandatory to allow the text to "breathe" and to accommodate stacked Arabic diacritics without overlap.

## Layout & Spacing

The design system employs a **Fixed-Fluid Hybrid** layout. On mobile, it uses a 4-column grid with 24px side margins to create a sense of focused verticality. On larger screens, the content is contained within a maximum width to maintain the "book-like" reading experience.

Spacing is used generously to separate logical sections. Rather than using heavy lines, use whitespace to define boundaries. The "rhythm" of the app should feel unhurried, with ample padding inside cards and around textual content.

## Elevation & Depth

Hierarchy is established through **Ambient Shadows** and **Tonal Layering**. 

*   **The Foundation:** The light beige background is the lowest level.
*   **The Surface:** White cards sit on the foundation with an extremely soft, diffused shadow (Blur: 20px, Opacity: 4%, Color: Charcoal). This creates a gentle lift that feels ethereal rather than heavy.
*   **Patterns:** Use delicate Islamic geometric patterns (star or tessellation motifs) at 5% opacity. These should be applied to the background of the "Surah Header" or as a divider between Juz sections, never behind the main reading text.

## Shapes

The shape language is defined by "Smooth Geometries." Avoid sharp corners entirely to maintain the calm aesthetic.

All primary containers, including cards and input fields, use a **16px (1rem)** corner radius. For larger elements like the main reading area or decorative banners, use **24px (1.5rem)**. This high level of roundedness mimics the organic feel of handmade paper and modern premium hardware.

## Components

*   **Buttons:** Primary buttons are Sage Green with white text, using a 100px radius (pill-shaped) for a modern feel. Secondary buttons use a Sage Green outline with 1px thickness.
*   **Cards:** Pure white background, 16px rounded corners, and a subtle 1px border in a slightly darker beige (#E8E3D9) to define the edge against the background.
*   **Ayah Selectors:** When a verse is selected, apply a soft Sage Green highlight (#8DAA91 at 15% opacity) with a 4px rounded corner highlight box.
*   **Progress Indicators:** Use thin, elegant lines for Juz/Para progress. Avoid bulky progress bars.
*   **Dividers:** Instead of solid lines, use a centered, low-opacity geometric motif (e.g., a small 8-pointed star) to separate long sections of text.
*   **Chips:** Used for tags (e.g., "Meccan," "Medinan," "Sajdah"). These should have a subtle beige fill and Charcoal text.