---
name: Monochrome Atelier
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#4c4546'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#7e7576'
  outline-variant: '#cfc4c5'
  surface-tint: '#5e5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1b'
  on-primary-container: '#848484'
  inverse-primary: '#c6c6c6'
  secondary: '#5d5e66'
  on-secondary: '#ffffff'
  secondary-container: '#e3e1ec'
  on-secondary-container: '#63646c'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1b1b1b'
  on-tertiary-container: '#848484'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2e2e2'
  primary-fixed-dim: '#c6c6c6'
  on-primary-fixed: '#1b1b1b'
  on-primary-fixed-variant: '#474747'
  secondary-fixed: '#e3e1ec'
  secondary-fixed-dim: '#c6c5cf'
  on-secondary-fixed: '#1a1b22'
  on-secondary-fixed-variant: '#46464e'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c6'
  on-tertiary-fixed: '#1b1b1b'
  on-tertiary-fixed-variant: '#474747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 56px
    fontWeight: '600'
    lineHeight: 64px
    letterSpacing: -0.04em
  display-lg-mobile:
    fontFamily: Geist
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-xs:
    fontFamily: Geist
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.06em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies an editorial atelier aesthetic: surgical precision, architectural geometry, and absolute clarity. Rooted in the stark, confident line work of structural craft, the visual voice bridges high-end architectural documentation with functional digital utility.

Targeted at discerning homeowners, architects, and master craftspeople, the interface evokes focus, permanence, and uncompromising quality. The design movement is a synthesis of **High-Contrast Minimalism** and **Swiss International Typographic Style**: pure white negative space, solid pitch-black structural strokes, disciplined typographic hierarchy, and tonal slate surfaces that organize without cluttering.

## Colors

The palette is resolutely achromatic. It leverages strict contrast ratios to establish architectural hierarchy without chroma distractions.

- **Primary (`#000000`)**: Key structural elements, primary actions, prominent headlines, and high-impact borders.
- **Secondary (`#71717A`)**: Supporting text, meta values, inactive iconography, and secondary indicators.
- **Base Neutral (`#FFFFFF`)**: The foundational canvas, precisely calibrated to seamlessly blend with white assets and markups.
- **Container Tiers (`#F4F4F5`, `#E4E4E7`)**: Functional surface separations. `#F4F4F5` serves as the primary canvas inset and card background, while `#E4E4E7` defines subtle dividing strokes, hover states, and recessed interactive wells.
- **Muted Contrast (`#18181B`, `#27272A`)**: Reserved for inverted chips, persistent badges, and high-contrast callouts.

## Typography

Geist provides an unyielding, balanced, and technical cadence across all communication levels. Monospaced clarity meets typographic balance in its standard sans cut. 

- Large display sizes employ tight, negative letter tracking to give editorial gravitas to structural project milestones.
- Text uses proportional sizing with optical weights calibrated for high-contrast reading against `#FFFFFF` and `#F4F4F5`.
- Labels and micro-copy leverage subtle positive tracking (`letter-spacing: 0.02em` to `0.06em`) and medium/semibold weights to preserve crisp rendering even at tiny scales.

## Layout & Spacing

The layout is built upon an architectural 12-column responsive fluid grid on desktop, scaling to 8 columns on tablet and 4 columns on mobile devices.

- **Desktop (≥1024px)**: Outer margin is fixed to `3rem` (`48px`) with gutters of `1.5rem` (`24px`). Generous white margins mirror wide matte margins in architectural prints.
- **Tablet (768px - 1023px)**: Outer margin scales to `2rem` (`32px`) with `1.25rem` (`20px`) gutters.
- **Mobile (<768px)**: Canvas margin collapses to `1.25rem` (`20px`) with `1rem` (`16px`) gutters. Multi-column editorial modules collapse into single-column vertical stacks.
- Spacing rhythm relies strictly on a base-4 spatial module (4, 8, 16, 24, 40px) to maintain mathematical alignment across structural dividers and nested modules.

## Elevation & Depth

This design system avoids blurry drop shadows, soft gradients, and atmospheric lighting. Depth is rendered purely via **constructivist layering** and **tactile borders**:

- **Tonal Stepping**: The default ground is `#FFFFFF`. Secondary panels, data groups, and card backgrounds sit on `#F4F4F5`. Raised floating surfaces (modals, tooltips, popovers) return to crisp `#FFFFFF` with a deliberate 1px solid `#000000` perimeter border.
- **Crisp Outlines**: Borders are razor-sharp: exactly 1px or 2px solid `#000000` for active or focused states, and 1px solid `#E4E4E7` for resting contextual divisions.
- **Hard Offsets**: Where interactive elevation is necessary (such as dragged cards or elevated active buttons), depth is expressed via a hard, non-blurred offset shadow: `box-shadow: 2px 2px 0px #000000`.

## Shapes

The geometric vocabulary is clipped, deliberate, and architectural. The system uses a disciplined `Soft` (`roundedness: 1`) profile:

- Base interactive items, inputs, and badges use a precise `4px` (`0.25rem`) radius, preventing the harshness of raw 90-degree corners while preserving a technical drafting aesthetic.
- Medium containers and cards use `8px` (`0.5rem`) outer radii.
- Modals, large surface panels, and drawers scale up to `12px` (`0.75rem`).
- Radii are never pill-shaped; circular geometry is strictly reserved for user avatars and circular status counters.

## Components

### Buttons
- **Primary**: Solid `#000000` background with pure `#FFFFFF` Geist label. Resting border: 1px solid `#000000`. Hover state shifts to `#27272A` with immediate 150ms transition. Active state applies a hard `1px 1px 0px #000000` inset.
- **Secondary / Outline**: `#FFFFFF` background with 1px solid `#000000` stroke and black text. Hover fills to `#F4F4F5`.
- **Tertiary / Ghost**: Transparent fill, black text. Hover triggers `#F4F4F5` surface fill with no border.

### Input Fields
- Constructed with a `#FFFFFF` fill and a distinct 1px `#E4E4E7` border.
- Floating or focused state snaps immediately to a sharp 1.5px solid `#000000` outline with zero fuzzy ring glow.
- Placeholder text sits in `#71717A`. Helper labels sit strictly above the input using `label-xs` in uppercase tracking.

### Cards & Panels
- **Standard Card**: `#FFFFFF` background bound by a 1px solid `#E4E4E7` perimeter stroke. 
- **Interactive Card**: Same base, transitioning to a 1px solid `#000000` border with a subtle 2px 2px 0px `#000000` hard shadow on hover.
- **Data Inset Box**: `#F4F4F5` fill with no border, creating a soft recessed plane for technical specs, logs, and secondary metrics.

### Chips & Badges
- Micro-pill or 4px clipped tag.
- Neutral variant: `#F4F4F5` background, `#18181B` typography, 1px solid `#E4E4E7`.
- High-contrast variant: `#000000` fill with `#FFFFFF` uppercase label in `label-xs`.

### Lists & Structural Dividers
- Hairline dividers (1px solid `#E4E4E7`) isolate row entries.
- Row items use dynamic `#F4F4F5` hover fills spanning the full width of the container.
- Key data columns employ tabular figures in Geist to guarantee vertical numeric alignment.

### Checkboxes & Radio Buttons
- 16px square (checkbox) and 16px circle (radio).
- Unchecked: `#FFFFFF` fill with 1px solid `#000000` border.
- Checked: Solid `#000000` fill with pure `#FFFFFF` geometric checkmark icon or center dot. Focus visible via a 2px offset black ring.